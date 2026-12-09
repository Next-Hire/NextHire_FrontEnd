'use client';

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { informacaoCandidatoService } from "@/service/infoCandidatoService";
import {
  FormacaoAcademicaDTO,
  IdiomaDTO,
  ContatoDTO,
  AtualizarInformacaoCandidatoDTO,
  InformacaoCandidatoResponseDTO,
} from "@/@types/infoCandidatoTypes";
import { curriculoService } from "@/service/curriculoService";
import { CandidatoPATCH, usuarioService } from "@/service/usuarioService";
import {
  MESES_MAP,
  PerfilFormState,
  FORMACAO_VAZIA,
  ESTADO_INICIAL,
  FormacaoItem,
} from "@/@types/curriculoTypes";

const DATA_VAZIA_SENTINELA = "1900-01-01";

function paraInputDate(valor?: string): string {
  if (!valor) return "";
  const limpo = valor.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(limpo)) return limpo;

  const matchMesAno = limpo.match(/^([a-zA-ZçÇ]{3,})\s*[/\-\s]\s*(\d{4})$/);
  if (matchMesAno) {
    const mesChave = matchMesAno[1].slice(0, 3).toLowerCase();
    const mesNum = MESES_MAP[mesChave] || "01";
    return `${matchMesAno[2]}-${mesNum}-01`;
  }

  return "";
}

function calcularPeriodoAnos(inicio: string, fim: string): number {
  if (!inicio || !fim) return 0;
  const anoInicio = Number(inicio.split("-")[0]);
  const anoFim = Number(fim.split("-")[0]);
  if (isNaN(anoInicio) || isNaN(anoFim) || anoFim < anoInicio) return 0;
  return Math.max(1, anoFim - anoInicio + 1);
}

function dtoParaFormState(
  dto: InformacaoCandidatoResponseDTO,
  nomeUsuario: string,
  emailUsuario: string
): PerfilFormState {
  const idiomasTexto = (dto.idioma || [])
    .map((item) => (item.nivel ? `${item.idioma} (${item.nivel})` : item.idioma))
    .join(", ");

  const contatosTexto = (dto.contato || [])
    .map((c) => `${c.tipo} - ${c.valor}`)
    .join("\n");

  const formacoes: FormacaoItem[] = (dto.formacaoAcademica || []).map((f, index) => ({
    id: `form-${index}-${Date.now()}`,
    curso: f.nomeDaEscolaridade || "",
    instituicao: f.instituicao || "",
    tipoDeEscolaridade: f.tipoDeEscolaridade || "Técnico",
    dataInicio: paraInputDate(f.dataInicio),
    dataFim: paraInputDate(f.dataEncerramento),
  }));

  return {
    nomeCompleto: nomeUsuario,
    email: emailUsuario,
    telefone: dto.telefone || "",
    dataNascimento:
      dto.dataNascimento === DATA_VAZIA_SENTINELA ? "" : dto.dataNascimento || "",
    localidade: dto.endereco || "",
    situacaoProfissional: dto.situacaoProfissional || "desempregado",
    idioma: idiomasTexto,
    formacoes,
    contato: contatosTexto,
    resumoProfissional: dto.resumo || "",
    habilidades: dto.habilidade || [],
    nomeArquivoPdf: "",
  };
}

function formStateParaDto(form: PerfilFormState): AtualizarInformacaoCandidatoDTO {
  const idiomas: IdiomaDTO[] = form.idioma
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const match = item.match(/^(.+?)\s*\((.+)\)$/);
      if (match) {
        return { idioma: match[1].trim(), nivel: match[2].trim() };
      }
      return { idioma: item, nivel: "Intermediário" };
    });

  const contatos: ContatoDTO[] = form.contato
    .split("\n")
    .map((linha) => linha.trim())
    .filter(Boolean)
    .map((linha) => {
      const separador = linha.indexOf(" - ");
      if (separador > -1) {
        return {
          tipo: linha.slice(0, separador).trim(),
          valor: linha.slice(separador + 3).trim(),
        };
      }
      return { tipo: "Link", valor: linha };
    });

  if (form.email.trim()) {
    const contatosSemEmail = contatos.filter(
      (c) => c.tipo.toLowerCase() !== "email"
    );
    contatos.splice(
      0,
      contatos.length,
      { tipo: "Email", valor: form.email.trim() },
      ...contatosSemEmail
    );
  }

  const formacaoAcademica: FormacaoAcademicaDTO[] = form.formacoes.map((f) => ({
    nomeDaEscolaridade: f.curso.trim(),
    tipoDeEscolaridade: f.tipoDeEscolaridade || "Técnico",
    periodoAnos: calcularPeriodoAnos(f.dataInicio, f.dataFim),
    dataInicio: f.dataInicio,
    dataEncerramento: f.dataFim || "Atual",
    instituicao: f.instituicao.trim(),
  }));

  return {
    dataNascimento: form.dataNascimento || DATA_VAZIA_SENTINELA,
    telefone: form.telefone.trim(),
    resumo: form.resumoProfissional.trim(),
    endereco: form.localidade.trim() || null,
    situacaoProfissional: form.situacaoProfissional,
    formacaoAcademica,
    idioma: idiomas,
    contato: contatos.length > 0 ? contatos : null,
    habilidade: form.habilidades,
  };
}

function temAlgumCampoPreenchido(form: PerfilFormState): boolean {
  return Boolean(
    form.telefone.trim() ||
      form.dataNascimento ||
      form.localidade.trim() ||
      form.idioma.trim() ||
      form.resumoProfissional.trim() ||
      form.contato.trim() ||
      form.formacoes.length > 0 ||
      form.habilidades.length > 0
  );
}

export function useEditarPerfil() {
  const router = useRouter();
  const { usuario, loading: authLoading, atualizarEstadoUsuario } = useAuth();

  const [infoCandidatoId, setInfoCandidatoId] = useState<number | null>(null);
  const [formData, setFormData] = useState<PerfilFormState>(ESTADO_INICIAL);
  const [novaFormacao, setNovaFormacao] = useState<Omit<FormacaoItem, "id">>(FORMACAO_VAZIA);
  const [novaHabilidade, setNovaHabilidade] = useState("");
  const [arquivoPdf, setArquivoPdf] = useState<File | null>(null);
  const [carregandoDados, setCarregandoDados] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const carregarPerfil = useCallback(async () => {
    if (!usuario?.usuarioId) return;

    try {
      setCarregandoDados(true);
      const dados = await informacaoCandidatoService.buscarPorCandidato(usuario.usuarioId);
      setInfoCandidatoId(dados.infoCandidatoId);
      setFormData(dtoParaFormState(dados, usuario.nome, usuario.email));
    } catch (error: any) {
      if (error?.response?.status === 404) {
        setInfoCandidatoId(null);
        setFormData((prev) => ({
          ...prev,
          nomeCompleto: usuario.nome,
          email: usuario.email,
        }));
      } else {
        toast.error("Erro ao carregar informações do perfil.");
      }
    } finally {
      setCarregandoDados(false);
    }
  }, [usuario]);

  useEffect(() => {
    if (!authLoading && usuario?.usuarioId) {
      carregarPerfil();
    }
  }, [authLoading, usuario, carregarPerfil]);

  const atualizarCampo = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const atualizarCampoFormacao = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNovaFormacao((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdicionarFormacao = () => {
    const cursoLimpo = novaFormacao.curso.trim();
    const instituicaoLimpa = novaFormacao.instituicao.trim();
    if (!cursoLimpo && !instituicaoLimpa) return;

    const novoItem: FormacaoItem = {
      id: `${Date.now()}-${formData.formacoes.length + 1}`,
      curso: cursoLimpo || "Formação não informada",
      instituicao: instituicaoLimpa || "Instituição não informada",
      tipoDeEscolaridade: novaFormacao.tipoDeEscolaridade || "Técnico",
      dataInicio: novaFormacao.dataInicio,
      dataFim: novaFormacao.dataFim,
    };

    setFormData((prev) => ({
      ...prev,
      formacoes: [...prev.formacoes, novoItem],
    }));
    setNovaFormacao(FORMACAO_VAZIA);
  };

  const handleRemoverFormacao = (idParaRemover: string) => {
    setFormData((prev) => ({
      ...prev,
      formacoes: prev.formacoes.filter((item) => item.id !== idParaRemover),
    }));
  };

  const handleAdicionarHabilidade = () => {
    const habilidadeLimpa = novaHabilidade.trim();
    if (!habilidadeLimpa) return;

    const jaExiste = formData.habilidades.some(
      (item) => item.toLowerCase() === habilidadeLimpa.toLowerCase()
    );
    if (jaExiste) {
      setNovaHabilidade("");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      habilidades: [...prev.habilidades, habilidadeLimpa],
    }));
    setNovaHabilidade("");
  };

  const handleRemoverHabilidade = (habilidadeParaRemover: string) => {
    setFormData((prev) => ({
      ...prev,
      habilidades: prev.habilidades.filter((item) => item !== habilidadeParaRemover),
    }));
  };

  const handleSelecionarArquivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (arquivo) {
      setArquivoPdf(arquivo);
      setFormData((prev) => ({ ...prev, nomeArquivoPdf: arquivo.name }));
    }
  };

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!usuario?.usuarioId) {
      toast.error("Usuário não autenticado.");
      return;
    }

    try {
      setSalvando(true);

      // 1. Atualiza nome/email na tabela Usuario apenas se foram preenchidos e alterados
      const nomeAtual = formData.nomeCompleto.trim();
      const emailAtual = formData.email.trim();
      const nomeOriginal = (usuario.nome || "").trim();
      const emailOriginal = (usuario.email || "").trim();

      const nomeAlterado = Boolean(nomeAtual) && nomeAtual !== nomeOriginal;
      const emailAlterado =
        Boolean(emailAtual) && emailAtual.toLowerCase() !== emailOriginal.toLowerCase();

      if (nomeAlterado || emailAlterado) {
        const dadosPatch: CandidatoPATCH = {};
        if (nomeAlterado) dadosPatch.nome = nomeAtual;
        if (emailAlterado) dadosPatch.email = emailAtual;

        await usuarioService.atualizarCandidato(usuario.usuarioId, dadosPatch);
        atualizarEstadoUsuario(dadosPatch);
      }

      const manualDto = formStateParaDto(formData);

      // 2. Se anexou um currículo em PDF, envia e sincroniza primeiro
      if (arquivoPdf) {
        await curriculoService.enviarCurriculoArquivo(usuario.usuarioId, arquivoPdf);

        // Busca os dados recém-extraídos do currículo para não sobrescrevê-los com campos vazios
        const dadosCurriculo = await informacaoCandidatoService.buscarPorCandidato(
          usuario.usuarioId
        );
        setInfoCandidatoId(dadosCurriculo.infoCandidatoId);

        // Se o usuário também preencheu algum campo manualmente, mescla por cima do currículo
        if (temAlgumCampoPreenchido(formData)) {
          const payloadMesclado: AtualizarInformacaoCandidatoDTO = {
            dataNascimento:
              formData.dataNascimento ||
              dadosCurriculo.dataNascimento ||
              DATA_VAZIA_SENTINELA,
            telefone: formData.telefone.trim() || dadosCurriculo.telefone || "",
            resumo:
              formData.resumoProfissional.trim() || dadosCurriculo.resumo || "",
            endereco:
              formData.localidade.trim() || dadosCurriculo.endereco || null,
            situacaoProfissional:
              formData.situacaoProfissional || dadosCurriculo.situacaoProfissional,
            formacaoAcademica:
              manualDto.formacaoAcademica.length > 0
                ? manualDto.formacaoAcademica
                : dadosCurriculo.formacaoAcademica,
            idioma:
              manualDto.idioma.length > 0
                ? manualDto.idioma
                : dadosCurriculo.idioma,
            contato: formData.contato.trim()
              ? manualDto.contato
              : dadosCurriculo.contato,
            habilidade:
              formData.habilidades.length > 0
                ? formData.habilidades
                : dadosCurriculo.habilidade,
          };

          await informacaoCandidatoService.atualizar(
            dadosCurriculo.infoCandidatoId,
            payloadMesclado
          );
        }
      } else if (infoCandidatoId) {
        // 3a. Atualiza o registro existente mantendo os valores preenchidos (ou vazios)
        await informacaoCandidatoService.atualizar(infoCandidatoId, manualDto);
      } else if (temAlgumCampoPreenchido(formData)) {
        // 3b. Cria um novo registro mesmo que apenas 1 campo tenha sido preenchido
        const criado = await informacaoCandidatoService.adicionar({
          ...manualDto,
          candidatoId: usuario.usuarioId,
        });
        setInfoCandidatoId(criado.infoCandidatoId);
      }

      toast.success("Informações atualizadas com sucesso!");
      router.back();
    } catch (error: any) {
      const mensagem =
        typeof error?.response?.data === "string"
          ? error.response.data
          : error?.response?.data?.message ||
            error?.message ||
            "Erro ao salvar informações do perfil.";
      toast.error(mensagem);
    } finally {
      setSalvando(false);
    }
  };

  return {
    usuario,
    formData,
    novaFormacao,
    novaHabilidade,
    setNovaHabilidade,
    carregandoDados: authLoading || carregandoDados,
    salvando,
    atualizarCampo,
    atualizarCampoFormacao,
    handleAdicionarFormacao,
    handleRemoverFormacao,
    handleAdicionarHabilidade,
    handleRemoverHabilidade,
    handleSelecionarArquivo,
    handleSalvar,
    voltar: () => router.back(),
  };
}