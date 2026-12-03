"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import CardRanking from "@/components/cardRanking/cardRanking";
import Header from "@/components/header/header";
import { ArrowLeft, Clock, Funnel, Search } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService";
import { ItemCandidatoPainelDTO } from "@/service/candidatoProcessoSeletivoService";
import { api } from "@/service/api";

import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from "@/components/select/select";
import { useAnotacaoService } from "@/hooks/useAnotacaoService";

type CandidatoComPosicao = ItemCandidatoPainelDTO & {
    posicao: number;
};

function obterInicial(nome?: string): string {
    if (nome == undefined)
        return ""

    return nome[0].trim().toUpperCase()
}

function ScoreRing({
    value,
    label,
    horizontal = false,
}: {
    value: number | null;
    label: string;
    horizontal?: boolean;
}) {
    const valorSeguro = value !== null ? Math.min(100, Math.max(0, value)) : 0;
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (valorSeguro / 100) * circumference;

    return (
        <div
            className={
                horizontal
                    ? "flex items-center gap-3"
                    : "flex flex-col items-center gap-2"
            }
        >
            <div className="relative flex items-center justify-center w-16 h-16">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                    <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="7"
                    />
                    <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="none"
                        stroke="#5682D9"
                        strokeWidth="7"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="butt"
                    />
                </svg>
                <span className="absolute text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
                    {value !== null ? `${valorSeguro}%` : "--"}
                </span>
            </div>
            <span className="text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
                {label}
            </span>
        </div>
    );
}

export default function RankingProcessoPage() {
    const params = useParams<{ processoSeletivoId: string }>();
    const processoSeletivoId = Number(params.processoSeletivoId);

    const { usuario } = useAuth();
    const { buscarPorId, processoSeletivoID } = useProcessoSeletivo();

    const {cadastrarAnotacaoNoCandidato, gestorId, setGestorId, anotacaoComentario, setAnotacaoComentario, candidatoId, setCandidatoId, erro, loading} = useAnotacaoService()

    const [carregando, setCarregando] = useState(true);
    const [salvandoAnotacao, setSalvandoAnotacao] = useState(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [pesquisa, setPesquisa] = useState("");
    const [filter, setFilter] = useState("Geral");
    const [avaliacoesPorId, setAvaliacoesPorId] = useState<Record<number, string>>({});

    useEffect(() => {
        if (!processoSeletivoId || Number.isNaN(processoSeletivoId)) {
            setCarregando(false);
            return;
        }

        let ativo = true;
        setCarregando(true);

        buscarPorId(processoSeletivoId).finally(() => {
            if (ativo)
                setCarregando(false);
        });

        return () => {
            ativo = false;
        };
    }, [processoSeletivoId, buscarPorId]);

    const candidatosComPosicao: CandidatoComPosicao[] = useMemo(() => {
        const lista = processoSeletivoID?.candidatos ?? [];
        return lista.map((candidato, index) => ({
            ...candidato,
            posicao: index + 1,
        }));
    }, [processoSeletivoID]);

    const candidatosFiltrados = useMemo(() => {
        const termo = pesquisa.trim().toLowerCase();

        const listaPorNome = candidatosComPosicao.filter(
            (candidato) =>
                candidato.nome.toLowerCase().includes(termo) ||
                candidato.email.toLowerCase().includes(termo)
        );

        if (filter === "Hard-skill") {
            return [...listaPorNome].sort(
                (a, b) => (b.hardSkills ?? -1) - (a.hardSkills ?? -1)
            );
        }

        if (filter === "Soft-skill") {
            return [...listaPorNome].sort(
                (a, b) => (b.softSkills ?? -1) - (a.softSkills ?? -1)
            );
        }

        if (filter === "Situacao") {
            return [...listaPorNome].sort(
                (a, b) => (b.situacao ?? -1) - (a.situacao ?? -1)
            );
        }

        return [...listaPorNome].sort((a, b) => a.posicao - b.posicao);
    }, [candidatosComPosicao, pesquisa, filter]);

    const candidatoSelecionado = useMemo(() => {
        if (candidatosComPosicao.length === 0) return null;
        return (
            candidatosComPosicao.find((c) => c.candidatoId === selectedId) ??
            candidatosComPosicao[0]
        );
    }, [candidatosComPosicao, selectedId]);

    const avaliacaoAtual = candidatoSelecionado
        ? (avaliacoesPorId[candidatoSelecionado.candidatoId] ?? "")
        : "";

    const handleSalvarAvaliacao = async () => {
        if (!candidatoSelecionado) return;

        const conteudo = avaliacaoAtual.trim();
        if (!conteudo) {
            toast.warning("Escreva uma anotação antes de salvar.");
            return;
        }

        if (!usuario?.usuarioId) {
            toast.error("Não foi possível identificar o gestor logado.");
            return;
        }

        setSalvandoAnotacao(true);
        try {
            await api.post("/api/v1/Anotacao", {
                candidatoId: candidatoSelecionado.candidatoId,
                conteudo,
                gestorId: usuario.usuarioId,
            });

            setAvaliacoesPorId((prev) => ({
                ...prev,
                [candidatoSelecionado.candidatoId]: "",
            }));

            toast.success("Anotação salva com sucesso!");
            await buscarPorId(processoSeletivoId);
        } catch (error: any) {
            const mensagem =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message ||
                "Erro ao salvar anotação.";
            toast.error(mensagem);
        } finally {
            setSalvandoAnotacao(false);
        }
    };

    if (carregando) {
        return (
            <>
                <Header />
                <main className="flex justify-center items-center min-h-[88vh]">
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
                <main className="flex flex-col justify-center items-center gap-4 min-h-[88vh]">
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
                        <div className="flex gap-1 items-center">
                            <Clock size={18} color="#172554" />
                            <p className="text-lg text-blue-950 font-(family-name:--font-jost)">
                                Área:{" "}
                                <span className="text-gray-700 font-medium">
                                    {processoSeletivoID.area}
                                </span>
                            </p>
                        </div>
                    </section>

                    {/* Seção candidato + ranking */}
                    <section className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] lg:items-stretch gap-6">
                        {candidatoSelecionado ? (
                            <section className="card flex flex-col gap-6">
                                <div className="flex items-center justify-between font-(family-name:--font-instrument-sans)">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center justify-center w-14 h-14 bg-blue-950 rounded-full text-2xl text-white font-semibold">
                                            <p>{obterInicial(candidatoSelecionado.nome)}</p>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-medium text-blue-950">
                                                {candidatoSelecionado.nome}
                                            </h2>
                                            <p className="text-sm text-gray-600 font-(family-name:--font-jost)">
                                                {candidatoSelecionado.email} •{" "}
                                                {candidatoSelecionado.progresso}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Gráficos de pontuação */}
                                <div className="flex flex-wrap items-start gap-8 px-2 font-(family-name:--font-jost)">
                                    <ScoreRing
                                        value={candidatoSelecionado.hardSkills}
                                        label="Hard-skill"
                                    />
                                    <ScoreRing
                                        value={candidatoSelecionado.softSkills}
                                        label="Soft-skill"
                                    />
                                    <ScoreRing
                                        value={candidatoSelecionado.situacao}
                                        label="Situação"
                                    />
                                    <ScoreRing
                                        value={candidatoSelecionado.notaGeralPercentual}
                                        label="Total"
                                        horizontal
                                    />
                                </div>

                                {/* Informações */}
                                <div className="border border-blue-950/30 rounded-xl p-5 flex flex-col gap-4 text-blue-950">
                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-1.5">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliação do questionário
                                        </h3>
                                        <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                            {candidatoSelecionado.comentarioRespostas ??
                                                "Candidato ainda não possui avaliação das respostas pela IA."}
                                        </p>
                                    </div>

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-1.5">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliação do currículo
                                        </h3>
                                        <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                            {candidatoSelecionado.comentarioCurriculo ??
                                                "Candidato ainda não possui avaliação do currículo pela IA."}
                                        </p>
                                    </div>

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-3">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliações do candidato (
                                            {candidatoSelecionado.totalAnotacoes})
                                        </h3>

                                        {candidatoSelecionado.anotacoes.length > 0 && (
                                            <div className="flex flex-col gap-2">
                                                {candidatoSelecionado.anotacoes.map(
                                                    (anotacao) => (
                                                        <div
                                                            key={anotacao.anotacaoId}
                                                            className="bg-blue-950/5 rounded-lg p-3 text-sm font-(family-name:--font-jost)"
                                                        >
                                                            <p className="font-semibold text-blue-950">
                                                                {anotacao.nomeGestor}
                                                            </p>
                                                            <p className="text-gray-700">
                                                                {anotacao.conteudo}
                                                            </p>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                        <form action="" onSubmit={cadastrarAnotacaoNoCandidato}>
                                            <textarea
                                                rows={4}
                                                // value={avaliacaoAtual}
                                                value={anotacaoComentario}
                                                onChange={(e) =>
                                                    
                                                    // setAvaliacoesPorId((prev) => ({
                                                        // ...prev,
                                                        // [candidatoSelecionado.candidatoId]:
                                                        //     e.target.value,
                                                        // }))
                                                        setAnotacaoComentario(e.target.value)
                                                }
                                                placeholder="Escreva uma anotação sobre este candidato..." 
                                                className="w-full rounded-lg border border-blue-950/30 p-3 text-sm text-blue-950 font-(family-name:--font-jost) focus:outline-none focus:border-blue-950 resize-y"
                                            />
                                            <div className="flex justify-end">
                                                <button
                                                    type="button"
                                                    disabled={salvandoAnotacao}
                                                    className="botaoEscuro disabled:opacity-60"
                                                    onClick={handleSalvarAvaliacao}
                                                >
                                                    {salvandoAnotacao
                                                        ? "Salvando..."
                                                        : "Salvar avaliação"}
                                                </button>
                                            </div>
                                        </form>
                                        {/* <textarea
                                            rows={4}
                                            value={avaliacaoAtual}
                                            onChange={(e) =>
                                                setAvaliacoesPorId((prev) => ({
                                                    ...prev,
                                                    [candidatoSelecionado.candidatoId]:
                                                        e.target.value,
                                                }))
                                            }
                                            placeholder="Escreva uma anotação sobre este candidato..."
                                            className="w-full rounded-lg border border-blue-950/30 p-3 text-sm text-blue-950 font-(family-name:--font-jost) focus:outline-none focus:border-blue-950 resize-y"
                                        />
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                disabled={salvandoAnotacao}
                                                className="botaoEscuro disabled:opacity-60"
                                                onClick={handleSalvarAvaliacao}
                                            >
                                                {salvandoAnotacao
                                                    ? "Salvando..."
                                                    : "Salvar avaliação"}
                                            </button>
                                        </div> */}
                                    </div>
                                </div>
                            </section>
                        ) : (
                            <section className="card flex items-center justify-center">
                                <p className="text-gray-600 font-(family-name:--font-jost)">
                                    Nenhum candidato inscrito neste processo seletivo.
                                </p>
                            </section>
                        )}

                        {/* Seção Ranking */}
                        <section className="card flex flex-col gap-5 w-full min-h-0 lg:h-0 lg:min-h-full lg:overflow-hidden">
                            <div className="flex flex-col gap-1">
                                <h2 className="text-2xl text-blue-950 font-bold font-(family-name:--font-instrument-sans) flex gap-2 items-center">
                                    Ranking
                                    <span className="font-medium text-xl text-blue-950">
                                        ({processoSeletivoID.totalCandidatos} candidatos)
                                    </span>
                                </h2>
                                <p className="text-base font-medium text-gray-600 font-(family-name:--font-jost)">
                                    Ordenado por compatibilidade com a vaga
                                </p>
                            </div>

                            {/* Barra de busca + filtro */}
                            <div className="flex items-center gap-2 w-full">
                                <div className="relative flex-1">
                                    <Search className="pointer-events-none absolute inset-y-0 left-3.5 my-auto h-4 w-4 text-current" />
                                    <input
                                        type="text"
                                        value={pesquisa}
                                        onChange={(e) => setPesquisa(e.target.value)}
                                        placeholder="Buscar candidato..."
                                        className="inputFiltro w-full h-10 pl-10!"
                                    />
                                </div>

                                <SelectRoot
                                    value={filter}
                                    onValueChange={(val) => {
                                        if (val) setFilter(String(val));
                                    }}
                                    defaultValue="Geral"
                                >
                                    <SelectTrigger
                                        aria-label="Filtrar candidatos"
                                        className="w-14! h-8! flex items-center justify-center"
                                    >
                                        <Funnel className="h-4 w-4 shrink-0" />
                                        <span className="sr-only">
                                            <SelectValue placeholder="Filtro" />
                                        </span>
                                    </SelectTrigger>

                                    <SelectPortal>
                                        <SelectPositioner>
                                            <SelectPopup>
                                                <SelectItem value="Geral">Geral</SelectItem>
                                                <SelectItem value="Soft-skill">
                                                    Soft-skill
                                                </SelectItem>
                                                <SelectItem value="Hard-skill">
                                                    Hard-skill
                                                </SelectItem>
                                                <SelectItem value="Situacao">
                                                    Situação
                                                </SelectItem>
                                            </SelectPopup>
                                        </SelectPositioner>
                                    </SelectPortal>
                                </SelectRoot>
                            </div>

                            <div className="flex flex-col gap-3 min-h-0 lg:overflow-y-auto lg:flex-1 pr-1">
                                {candidatosFiltrados.map((candidato) => (
                                    <CardRanking
                                        key={candidato.candidatoId}
                                        posicao={candidato.posicao}
                                        nome={candidato.nome}
                                        nota={candidato.notaGeralPercentual}

                                        compatibilidade={candidato.notaGeralPercentual}
                                        possuiAvaliacao={
                                            candidato.possuiAvaliacaoAgente
                                        }
                                        selected={
                                            candidato.candidatoId ===
                                            candidatoSelecionado?.candidatoId
                                        }
                                        onClick={() =>
                                            setSelectedId(candidato.candidatoId)
                                        }
                                    />
                                ))}
                            </div>
                        </section>
                    </section>
                </div>
            </main>
        </>
    );
}