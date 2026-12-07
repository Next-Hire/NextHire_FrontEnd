'use client'

import {
  
  ContatoDTO,
  FormacaoAcademicaItemDTO,
  IdiomaItemDTO,
  // InformacaoCandidatoDTO,
  InformacaoCandidatoPUT,
} from "@/@types/infoCandidatoTypes"
import { curriculoService, InformacaoCandidatoDTO } from "@/service/curriculoService";
// Ajuste o caminho e o nome do service onde está o atualizarCandidato e CandidatoPATCH

import { usuarioService, CandidatoPATCH } from "@/service/usuarioService";
import { formatarDataParaInput } from "@/utils/dataUtils";
import { useCallback, useState } from "react";
import { toast } from "sonner";

export type estadoProfissional = 'empregado' | 'desempregado';

export function useCurriculoB22() {
  const [InformacaoCandidato, setInformacaoCandidato] = useState<InformacaoCandidatoDTO | null>(null);

  // Estados do Usuário (PATCH condicional)
  const [nome, setNome] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [nomeOriginal, setNomeOriginal] = useState<string>("");
  const [emailOriginal, setEmailOriginal] = useState<string>("");

  // Estados das Informações do Candidato (PUT)
  const [dataNascimento, setDataNascimento] = useState<string>("");
  const [resumo, setResumo] = useState<string>("");
  const [telefone, setTelefone] = useState<string>("");
  const [contato, setContato] = useState<ContatoDTO | null>(null);
  const [endereco, setEndereco] = useState<string>("");
  const [formacaoAcademica, setFormacaoAcademica] = useState<FormacaoAcademicaItemDTO[]>([]);
  const [idioma, setIdioma] = useState<IdiomaItemDTO[]>([]);
  const [situacaoProfissional, setSituacaoProfissional] = useState<estadoProfissional>("desempregado");
  const [habilidades, setHabilidades] = useState<string[]>([]);

  const [erro, setErro] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const inicializarDadosUsuario = useCallback((nomeInicial: string, emailInicial: string) => {
    setNome(nomeInicial);
    setNomeOriginal(nomeInicial);
    setEmail(emailInicial);
    setEmailOriginal(emailInicial);
  }, []);

  const listarCurriculoPorCandidatoViaInformacaoCandidato = useCallback(async (candId: number) => {
    setLoading(true);
    setErro(null);

    try {
      const response = await curriculoService.buscarInformacaoCandidato(candId);
      setInformacaoCandidato(response);

      setDataNascimento(formatarDataParaInput(response.dataNascimento));
      setResumo(response.resumo ?? "");
      setTelefone(response.telefone ?? "");
      setContato(response.contato ?? null);
      setEndereco(response.endereco ?? "");
      setFormacaoAcademica(response.formacaoAcademica ?? []);
      setIdioma(response.idioma ?? []);
      setHabilidades(response.habilidade ?? []);

      return response;
    } catch (error: any) {
      setInformacaoCandidato(null);
      const mensagemErro =
        error?.response?.data?.mensagem ||
        error?.response?.data?.message ||
        (typeof error?.response?.data === "string" ? error.response.data : null) ||
        error?.message ||
        "Não foi possível encontrar as informações do candidato.";

      setErro(mensagemErro);
      toast.error(mensagemErro);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const atualizarUsuarioSeAlterado = useCallback(
    async (candidatoId: number): Promise<{ sucesso: boolean; alterado: boolean }> => {
      const payloadUsuario: CandidatoPATCH = {};

      const nomeAtual = nome.trim();
      const emailAtual = email.trim();

      if (nomeAtual && nomeAtual !== nomeOriginal.trim()) {
        payloadUsuario.nome = nomeAtual;
      }

      if (emailAtual && emailAtual !== emailOriginal.trim()) {
        payloadUsuario.email = emailAtual;
      }

      // Nenhum dos dois campos mudou -> não chama o PATCH
      if (Object.keys(payloadUsuario).length === 0) {
        return { sucesso: true, alterado: false };
      }

      setLoading(true);
      setErro(null);

      try {
        await usuarioService.atualizarCandidato(candidatoId, payloadUsuario);

        if (payloadUsuario.nome) setNomeOriginal(payloadUsuario.nome);
        if (payloadUsuario.email) setEmailOriginal(payloadUsuario.email);

        return { sucesso: true, alterado: true };
      } catch (error: any) {
        const mensagemErro =
          error?.message || "Não foi possível atualizar nome ou e-mail.";

        setErro(mensagemErro);
        toast.error(mensagemErro);
        return { sucesso: false, alterado: true };
      } finally {
        setLoading(false);
      }
    },
    [nome, email, nomeOriginal, emailOriginal]
  );

  const atualizarInformacaoCandidato = useCallback(
    async (inforCandidatoID: number) => {
      setLoading(true);
      setErro(null);

      try {
        const payload: InformacaoCandidatoPUT = {
          dataNascimento,
          formacaoAcademica,
          idioma,
          resumo: resumo.trim(),
          telefone: telefone.trim(),
          contato,
          endereco: endereco.trim(),
          habilidade: habilidades,
        };

        const response = await curriculoService.atualizarInformacaoCandidato2(
          inforCandidatoID,
          payload
        );
        setInformacaoCandidato(response);
        toast.success("Informações atualizadas com sucesso!");
        return response;
      } catch (error: any) {
        const mensagemErro =
          error?.response?.data?.mensagem ||
          error?.response?.data?.message ||
          (typeof error?.response?.data === "string" ? error.response.data : null) ||
          error?.message ||
          "Não foi possível atualizar as informações.";

        setErro(mensagemErro);
        toast.error(mensagemErro);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [
      dataNascimento,
      formacaoAcademica,
      idioma,
      resumo,
      telefone,
      contato,
      endereco,
      habilidades,
    ]
  );

  return {
    listarCurriculoPorCandidatoViaInformacaoCandidato,
    atualizarInformacaoCandidato,
    inicializarDadosUsuario,
    atualizarUsuarioSeAlterado,

    InformacaoCandidato,
    setInformacaoCandidato,

    nome,
    setNome,
    email,
    setEmail,

    dataNascimento,
    setDataNascimento,
    resumo,
    setResumo,
    telefone,
    setTelefone,
    contato,
    setContato,
    endereco,
    setEndereco,
    formacaoAcademica,
    setFormacaoAcademica,
    idioma,
    setIdioma,
    situacaoProfissional,
    setSituacaoProfissional,
    habilidades,
    setHabilidades,

    loading,
    erro,
    setErro,
  };
}