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
  // type InformacaoCandidatoDTO,
} from "@/service/curriculoService";
import {InformacaoCandidatoDTO} from "@/@types/infoCandidatoTypes"
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService";
import { useAnotacao } from "@/hooks/useAnotacaoService";
import DetalhesCandidato from "@/components/rankingComp/DetalhesCandidato";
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
    useState<InformacaoCandidatoDTO | null>(null);
  const [curriculoCandidato, setCurriculoCandidato] =
    useState<CurriculoCandidatoDTO | null>(null);
  const [carregandoModal, setCarregandoModal] = useState(false);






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

  useEffect(() => {
    if (!modalAberto || !candidatoSelecionadoId) return;

    let ativo = true;
    setCarregandoModal(true);
    setInfoCandidato(null);
    setCurriculoCandidato(null);

    Promise.allSettled([
      curriculoService.buscarInformacaoCandidato(candidatoSelecionadoId),
      curriculoService.buscarCurriculoPorCandidato(candidatoSelecionadoId),
    ]).then(([infoRes, curriculoRes]) => {
      if (!ativo) return;

      setInfoCandidato(infoRes.status === "fulfilled" ? infoRes.value : null);
      setCurriculoCandidato(
        curriculoRes.status === "fulfilled" ? curriculoRes.value : null,
      );
      setCarregandoModal(false);
    });

    return () => {
      ativo = false;
    };
  }, [modalAberto, candidatoSelecionadoId]);

 const candidatoModal: CandidatoDetalhesModal | null = useMemo(() => {
    if (!candidatoSelecionado) return null;

    const c = candidatoSelecionado as any;
    const conv = curriculoCandidato?.curriculoConvertido as any;
    const info = infoCandidato as any;

    const anotacoesMapeadas = Array.isArray(c.anotacoesEntrevistas)
      ? c.anotacoesEntrevistas
      : Array.isArray(c.anotacoes)
        ? c.anotacoes.map((a: any, idx: number) => ({
            id: String(a.anotacaoId ?? a.id ?? idx),
            autor: a.nomeGestor ?? a.autor ?? "Gestor",
            texto: a.conteudo ?? a.texto ?? "",
          }))
        : undefined;

    const formacaoPrincipal =
      info?.formacaoAcademica?.[0] ?? conv?.escolaridade?.[0];

    const habilidades =
      Array.isArray(info?.habilidade) && info.habilidade.length > 0
        ? info.habilidade
        : Array.isArray(conv?.habilidades)
          ? conv.habilidades
          : [];

    const redesSociais = Array.isArray(info?.contato)
      ? info.contato
      : info?.contato
        ? [info.contato]
        : c.redesSociais;

    return {
      nome: c.nome ?? "Candidato",
      email: c.email,
      telefone: info?.telefone ?? conv?.telefone ?? c.telefone,
      sobre: info?.resumo ?? conv?.resumoProfissional ?? c.sobre ?? c.resumo,
      redesSociais,
      cargo: c.cargo ?? processoSeletivoID?.tituloProcesso,
      nota: c.nota ?? c.notaGeralPercentual,
      idade: c.idade,
      localidade: info?.endereco ?? c.localidade ?? c.endereco,
      formacaoCurso:
        formacaoPrincipal?.nomeDaEscolaridade ??
        formacaoPrincipal?.curso ??
        c.formacaoCurso,
      formacaoInstituicao:
        formacaoPrincipal?.instituicao ?? c.formacaoInstituicao,
      experiencias: conv?.experiencias ?? c.experiencias,
      habilidades,
      anotacoesEntrevistas: anotacoesMapeadas,
      comentarios: c.comentarios,
      avaliacaoQuestionario:
        c.comentarioRespostas ??
        c.avaliacaoQuestionario ??
        "Avaliação do questionário não disponível.",
      avaliacaoCurriculo:
        c.comentarioCurriculo ??
        c.avaliacaoCurriculo ??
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
          />
        </div>
      </main>
    </>
  );
}