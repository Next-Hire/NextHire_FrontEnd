"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Briefcase, Clock } from "lucide-react";
import Header from "@/components/header/header";
import { useAuth } from "@/context/AuthContext";
import {
  curriculoService,
  type CurriculoCandidatoDTO,
} from "@/service/curriculoService";
import type { InformacaoCandidatoResponseDTO } from "@/@types/infoCandidatoTypes";
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService";
import { useAnotacao } from "@/hooks/useAnotacaoService";
import { useRespostasCandidato } from "@/hooks/useRespostasCandidato";
import DetalhesCandidato from "@/components/rankingComp/DetalhesCandidato"; // 
import PainelRanking from "@/components/rankingComp/PainelRanking";
import ModalDetalhesCandidato, {
  type CandidatoDetalhesModal,
} from "@/components/modalDetalhesCandidato/modalDetalhesCandidato";
import {
  CandidatoComPosicao,
  TipoFiltro,
  normalizarTexto,
  obterNotaPorFiltro,
} from "@/components/rankingComp/rankingUtils";
import { informacaoCandidatoService } from "@/service/infoCandidatoService";


function calcularIdade(dataNascimento?: string | null): number | undefined {
  if (!dataNascimento) return undefined;

  const data = new Date(
    dataNascimento.includes("T") ? dataNascimento : `${dataNascimento}T00:00:00`,
  );
  if (Number.isNaN(data.getTime())) return undefined;

  const hoje = new Date();
  let idade = hoje.getFullYear() - data.getFullYear();
  const mesDiff = hoje.getMonth() - data.getMonth();

  if (mesDiff < 0 || (mesDiff === 0 && hoje.getDate() < data.getDate())) {
    idade -= 1;
  }

  return idade >= 0 ? idade : undefined;
}

function normalizarUrl(valor: string): string {
  const limpo = valor.trim();
  if (/^(https?:\/\/|mailto:|tel:)/i.test(limpo)) return limpo;
  return `https://${limpo}`;
}

function inferirNomeRede(url: string, fallback: string): string {
  const lower = url.toLowerCase();
  if (lower.includes("linkedin")) return "LinkedIn";
  if (lower.includes("github")) return "GitHub";
  if (lower.includes("instagram")) return "Instagram";
  if (lower.includes("youtube") || lower.includes("youtu.be")) return "YouTube";
  if (lower.includes("twitter") || lower.includes("x.com")) return "X";

  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

function normalizarRedesSociais(
  contato: unknown,
): { nome: string; url: string }[] {
  const lista = Array.isArray(contato) ? contato : contato ? [contato] : [];

  return lista
    .map((item) => {
      if (item && typeof item === "object") {
        // Formato ContatoDTO: { tipo, valor }
        if ("tipo" in item && "valor" in item) {
          const { tipo, valor } = item as { tipo?: string; valor?: string };
          if (valor?.trim()) {
            const url = normalizarUrl(valor);
            const nome = tipo?.trim() || inferirNomeRede(url, valor.trim());
            return { nome, url };
          }
        }

        // Formato RedeSocialCandidato: { nome, url }
        if ("nome" in item && "url" in item) {
          const { nome, url } = item as { nome?: string; url?: string };
          if (nome?.trim() && url?.trim()) {
            return { nome: nome.trim(), url: normalizarUrl(url) };
          }
        }
      }

      if (typeof item === "string" && item.trim()) {
        const url = normalizarUrl(item);
        return { nome: inferirNomeRede(url, item.trim()), url };
      }

      return null;
    })
    .filter((x): x is { nome: string; url: string } => x !== null);
}

function formatarExperiencias(experiencias: unknown): string | undefined {
  if (!experiencias) return undefined;

  if (typeof experiencias === "string") {
    return experiencias.trim() || undefined;
  }

  if (Array.isArray(experiencias)) {
    const linhas = experiencias
      .map((exp) => {
        if (typeof exp === "string") return exp.trim();
        if (exp && typeof exp === "object") {
          const e = exp as Record<string, unknown>;

          const inicio =
            typeof e.dataInicio === "string" ? e.dataInicio.trim() : "";
          const fim = e.atualmenteTrabalhando
            ? "Atual"
            : typeof e.dataEncerramento === "string"
              ? e.dataEncerramento.trim()
              : "";

          const periodo =
            typeof e.periodo === "string" && e.periodo.trim()
              ? e.periodo.trim()
              : [inicio, fim].filter(Boolean).join(" - ");

          const cabecalho = [e.cargo, e.empresa, periodo]
            .filter(
              (v): v is string => typeof v === "string" && v.trim().length > 0,
            )
            .join(" · ");

          const descricao =
            typeof e.descricao === "string" && e.descricao.trim()
              ? e.descricao.trim()
              : "";

          return [cabecalho, descricao].filter(Boolean).join("\n");
        }
        return "";
      })
      .filter(Boolean);

    return linhas.length > 0 ? linhas.join("\n\n") : undefined;
  }

  return undefined;
}

export default function RankingProcessoPage() {
  const params = useParams<{ processoSeletivoId: string }>();
  const processoSeletivoId = Number(params.processoSeletivoId);

  const { usuario } = useAuth();
  const { buscarPorId, processoSeletivoID } = useProcessoSeletivo();
  const { adicionarAnotacao, carregandoAnotacao } = useAnotacao();

  const [carregando, setCarregando] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [pesquisa, setPesquisa] = useState("");
  const [filter, setFilter] = useState<TipoFiltro>("Geral");
  const [modalAberto, setModalAberto] = useState(false);

  const [infoCandidato, setInfoCandidato] =
    useState<InformacaoCandidatoResponseDTO | null>(null);
  const [curriculoCandidato, setCurriculoCandidato] =
    useState<CurriculoCandidatoDTO | null>(null);

  useEffect(() => {
    if (!processoSeletivoId || Number.isNaN(processoSeletivoId)) {
      setCarregando(false);
      return;
    }

    let ativo = true;
    setCarregando(true);

    buscarPorId(processoSeletivoId).finally(() => {
      if (ativo) setCarregando(false);
    });

    return () => {
      ativo = false;
    };
  }, [processoSeletivoId, buscarPorId]);

  const candidatosOrdenados: CandidatoComPosicao[] = useMemo(() => {
    const lista = [...(processoSeletivoID?.candidatos ?? [])];

    lista.sort((a, b) => {
      const notaA = obterNotaPorFiltro(a, filter) ?? -1;
      const notaB = obterNotaPorFiltro(b, filter) ?? -1;
      if (notaB !== notaA) return notaB - notaA;

      const geralA = a.notaGeralPercentual ?? -1;
      const geralB = b.notaGeralPercentual ?? -1;
      if (geralB !== geralA) return geralB - geralA;

      return (a.nome ?? "").localeCompare(b.nome ?? "");
    });

    return lista.map((candidato, index) => ({
      ...candidato,
      posicao: index + 1,
    }));
  }, [processoSeletivoID, filter]);

  const candidatosFiltrados = useMemo(() => {
    const termo = normalizarTexto(pesquisa.trim());
    if (!termo) return candidatosOrdenados;

    return candidatosOrdenados.filter(
      (candidato) =>
        normalizarTexto(candidato.nome).includes(termo) ||
        normalizarTexto(candidato.email).includes(termo),
    );
  }, [candidatosOrdenados, pesquisa]);

  const candidatoSelecionado = useMemo(() => {
    if (candidatosOrdenados.length === 0) return null;
    return (
      candidatosOrdenados.find((c) => c.candidatoId === selectedId) ??
      candidatosFiltrados[0] ??
      candidatosOrdenados[0]
    );
  }, [candidatosOrdenados, candidatosFiltrados, selectedId]);

  const candidatoSelecionadoId = candidatoSelecionado?.candidatoId;

  const processoIdValido =
    processoSeletivoID?.processoSeletivoId ??
    (Number.isFinite(processoSeletivoId) && processoSeletivoId > 0
      ? processoSeletivoId
      : null);

  const {
    grupos: gruposQuestionario,
    classificacoesRespondidas,
    loadingRespostas,
    erroRespostas,
  } = useRespostasCandidato({
    processoSeletivoId: modalAberto ? processoIdValido : null,
    candidatoId: modalAberto ? (candidatoSelecionadoId ?? null) : null,
  });

  useEffect(() => {
    if (!modalAberto || !candidatoSelecionadoId) return;

    let ativo = true;
    setInfoCandidato(null);
    setCurriculoCandidato(null);

    Promise.allSettled([
      informacaoCandidatoService.buscarPorCandidato(candidatoSelecionadoId),
      curriculoService.buscarCurriculoPorCandidato(candidatoSelecionadoId),
    ]).then(([infoRes, curriculoRes]) => {
      if (!ativo) return;

      setInfoCandidato(infoRes.status === "fulfilled" ? infoRes.value : null);
      setCurriculoCandidato(
        curriculoRes.status === "fulfilled" ? curriculoRes.value : null,
      );
    });
  }, [modalAberto, candidatoSelecionadoId]);

  const candidatoModal = useMemo<CandidatoDetalhesModal | null>(() => {
    if (!candidatoSelecionado) return null;

    const conv = curriculoCandidato?.curriculoConvertido;
    const info = infoCandidato;

    const anotacoesMapeadas = (candidatoSelecionado.anotacoes ?? []).map(
      (a, idx) => ({
        id: String(a.anotacaoId ?? idx),
        autor: a.nomeGestor || "Gestor",
        texto: a.conteudo || "",
      }),
    );

    const comentariosMapeados = [
      ...(candidatoSelecionado.comentarioRespostas
        ? [
            {
              id: "aval-questionario",
              autor: "Avaliação do questionário - Sistema",
              texto: candidatoSelecionado.comentarioRespostas,
            },
          ]
        : []),
      ...(candidatoSelecionado.comentarioCurriculo
        ? [
            {
              id: "aval-curriculo",
              autor: "Avaliação do currículo - Sistema",
              texto: candidatoSelecionado.comentarioCurriculo,
            },
          ]
        : []),
    ];

    const formacaoPrincipal =
      info?.formacaoAcademica?.[0] ?? conv?.escolaridade?.[0];

    const habilidadesBrutas: unknown[] =
      Array.isArray(info?.habilidade) && info.habilidade.length > 0
        ? info.habilidade
        : Array.isArray(conv?.habilidades)
          ? conv.habilidades
          : [];

    const habilidades: string[] = Array.from(
      new Set(
        habilidadesBrutas
          .filter((h): h is string => typeof h === "string")
          .map((h) => h.trim())
          .filter(Boolean),
      ),
    );

    const redesSociais = normalizarRedesSociais(info?.contato);

    return {
      nome: candidatoSelecionado.nome || "Candidato",
      email:
        candidatoSelecionado.email ||
        conv?.email ||
        undefined,
      telefone: info?.telefone || conv?.telefone || undefined,
      sobre: info?.resumo || conv?.resumoProfissional || undefined,
      redesSociais,
      cargo: processoSeletivoID?.tituloProcesso,
      nota: candidatoSelecionado.notaGeralPercentual ?? undefined,
      idade: calcularIdade(info?.dataNascimento),
      localidade: info?.endereco || undefined,
      formacaoCurso: formacaoPrincipal?.nomeDaEscolaridade || undefined,
      formacaoInstituicao: formacaoPrincipal?.instituicao || undefined,
      experiencias: formatarExperiencias(conv?.experiencias),
      habilidades,
      anotacoesEntrevistas: anotacoesMapeadas,
      comentarios: comentariosMapeados,
      avaliacaoQuestionario:
        candidatoSelecionado.comentarioRespostas ??
        "Avaliação do questionário não disponível.",
      avaliacaoCurriculo:
        candidatoSelecionado.comentarioCurriculo ??
        "Avaliação do currículo não disponível.",
    };
  }, [
    candidatoSelecionado,
    infoCandidato,
    curriculoCandidato,
    processoSeletivoID?.tituloProcesso,
  ]);

  async function handleSalvarAnotacao(conteudo: string): Promise<boolean> {
    const candidatoId = candidatoSelecionado?.candidatoId;
    const gestorId = usuario?.usuarioId;

    if (!candidatoId || Number.isNaN(candidatoId)) {
      toast.error("Selecione um candidato válido.");
      return false;
    }

    if (!gestorId || Number.isNaN(gestorId)) {
      toast.error("Gestor não identificado.");
      return false;
    }

    const criada = await adicionarAnotacao({
      candidatoId,
      conteudo,
      gestorId,
    });

    if (criada && processoSeletivoID?.processoSeletivoId) {
      await buscarPorId(processoSeletivoID.processoSeletivoId);
    }

    return Boolean(criada);
  }

  if (carregando) {
    return (
      <>
        <Header />
        <main className="flex justify-center items-center min-h-[88vh] py-8">
          <p className="text-blue-950 text-lg font-(family-name:--font-jost)">
            Carregando ranking...
          </p>
        </main>
      </>
    );
  }

  if (!processoSeletivoID) {
    return (
      <>
        <Header />
        <main className="flex flex-col justify-center items-center gap-4 min-h-[88vh] py-8">
          <p className="text-blue-950 text-lg font-(family-name:--font-jost)">
            Processo seletivo não encontrado.
          </p>
          <Link href="/processo-seletivo" className="underline text-blue-950">
            Voltar para processos seletivos
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex justify-center min-h-[88vh] py-8">
        <div className="flex flex-col w-4/5 gap-6">
          {/* Seção inicial */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <Link
                href="/processo-seletivo"
                aria-label="Voltar"
                className="text-blue-950 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <ArrowLeft className="w-7 h-7" />
              </Link>
              <h1 className="titulo">
                Ranking de candidatos:{" "}
                <span>{processoSeletivoID.tituloProcesso}</span>
              </h1>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-1 items-center">
              <div className="flex gap-1.5 items-center">
                <Briefcase size={18} color="#172554" />
                <p className="text-lg text-blue-950 font-(family-name:--font-jost)">
                  Área:{" "}
                  <span className="text-gray-700 font-medium">
                    {processoSeletivoID.area}
                  </span>
                </p>
              </div>

              <div className="flex gap-1.5 items-center">
                <Clock size={18} color="#172554" />
                <p className="text-lg text-blue-950 font-(family-name:--font-jost)">
                  Última atualização:{" "}
                  <span className="text-gray-700 font-medium">
                    hoje às 9:00am
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* Seção candidato e ranking */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] lg:items-stretch gap-6">
            <DetalhesCandidato
              candidato={candidatoSelecionado}
              carregandoAnotacao={carregandoAnotacao}
              onSalvarAnotacao={handleSalvarAnotacao}
              onAbrirModal={() => setModalAberto(true)}
            />

            <PainelRanking
              candidatos={candidatosFiltrados}
              totalCandidatos={processoSeletivoID.totalCandidatos}
              candidatoSelecionadoId={candidatoSelecionado?.candidatoId}
              pesquisa={pesquisa}
              onPesquisaChange={setPesquisa}
              filter={filter}
              onFilterChange={setFilter}
              onSelecionarCandidato={setSelectedId}
            />
          </section>

          <ModalDetalhesCandidato
            aberto={modalAberto}
            onClose={() => setModalAberto(false)}
            candidato={candidatoModal}
            questionarioGrupos={gruposQuestionario}
            classificacoesRespondidas={classificacoesRespondidas}
            loadingQuestionario={loadingRespostas}
            erroQuestionario={erroRespostas}
          />
        </div>
      </main>
    </>
  );
}