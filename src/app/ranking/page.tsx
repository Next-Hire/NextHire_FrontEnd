"use client";

import { useMemo, useState } from "react";
import CardRanking from "@/components/cardRanking/cardRanking";
import Header from "@/components/header/header";
import { Clock, Funnel, Search, X } from "lucide-react";

import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from "@/components/select/select";

type Candidato = {
    id: string;
    posicao: number;
    nome: string;
    nota: number;
    compatibilidade: number;
    hardSkill: number;
    softSkill: number;
    totalScore: number;
    categoria: "Soft-skill" | "Hard-skill";
    formacaoCurso: string;
    formacaoInstituicao: string;
    experiencias: string;
    habilidades: string[];
    avaliacaoInicial: string;
};

const CANDIDATOS_MOCK: Candidato[] = [
    {
        id: "1",
        posicao: 1,
        nome: "Matheus Souza",
        nota: 94,
        compatibilidade: 91,
        hardSkill: 91,
        softSkill: 91,
        totalScore: 91,
        categoria: "Hard-skill",
        formacaoCurso: "Análise de dados",
        formacaoInstituicao: "Faculdade Senai Cyber e IA",
        experiencias: "Análise de dados com TBM Studio",
        habilidades: ["C#", "React", "Node.js"],
        avaliacaoInicial: "",
    },
    {
        id: "2",
        posicao: 2,
        nome: "Pedro Marcos",
        nota: 88,
        compatibilidade: 85,
        hardSkill: 87,
        softSkill: 83,
        totalScore: 85,
        categoria: "Hard-skill",
        formacaoCurso: "Sistemas de Informação",
        formacaoInstituicao: "Faculdade Senai",
        experiencias: "Desenvolvimento backend com .NET e SQL",
        habilidades: ["C#", ".NET", "SQL Server", "Git"],
        avaliacaoInicial: "",
    },
    {
        id: "3",
        posicao: 3,
        nome: "João Pedro",
        nota: 86,
        compatibilidade: 83,
        hardSkill: 82,
        softSkill: 85,
        totalScore: 83,
        categoria: "Soft-skill",
        formacaoCurso: "Engenharia da Computação",
        formacaoInstituicao: "Senai Cyber e IA",
        experiencias: "Projetos full-stack e liderança de equipe",
        habilidades: ["TypeScript", "React", "Node.js"],
        avaliacaoInicial: "",
    },
    {
        id: "4",
        posicao: 4,
        nome: "Gustavo Oscar",
        nota: 84,
        compatibilidade: 82,
        hardSkill: 80,
        softSkill: 84,
        totalScore: 82,
        categoria: "Soft-skill",
        formacaoCurso: "Análise e Desenvolvimento de Sistemas",
        formacaoInstituicao: "Faculdade Senai",
        experiencias: "Suporte e análise de dados operacionais",
        habilidades: ["SQL", "Python", "Power BI"],
        avaliacaoInicial: "",
    },
    {
        id: "5",
        posicao: 5,
        nome: "Márcia Lopes",
        nota: 84,
        compatibilidade: 82,
        hardSkill: 84,
        softSkill: 79,
        totalScore: 82,
        categoria: "Hard-skill",
        formacaoCurso: "Ciência de Dados",
        formacaoInstituicao: "Senai Cyber e IA",
        experiencias: "Modelagem de dados e consultas avançadas",
        habilidades: ["SQL Server", "C#", "Docker"],
        avaliacaoInicial: "",
    },
    {
        id: "6",
        posicao: 5,
        nome: "Juliana Alves",
        nota: 83,
        compatibilidade: 82,
        hardSkill: 81,
        softSkill: 83,
        totalScore: 82,
        categoria: "Soft-skill",
        formacaoCurso: "Desenvolvimento de Sistemas",
        formacaoInstituicao: "Faculdade Senai",
        experiencias: "Desenvolvimento de aplicações web",
        habilidades: ["JavaScript", "React", "C#"],
        avaliacaoInicial: "",
    },
];

function obterInicial(nome?: string): string {
    const nomeLimpo = nome?.trim() ?? "";
    return nomeLimpo ? nomeLimpo[0].toUpperCase() : "?";
}

function ScoreRing({
    value,
    label,
    horizontal = false,
}: {
    value: number;
    label: string;
    horizontal?: boolean;
}) {
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
        <div
            className={
                horizontal
                    ? "flex items-center gap-3"
                    : "flex flex-col items-center gap-2"
            }
        >
            <div className="relative flex items-center justify-center w-16 h-16 shrink-0">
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
                    {value}%
                </span>
            </div>
            <span className="text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
                {label}
            </span>
        </div>
    );
}

export default function RankingPage() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("Todos");
    const [avaliacoesPorId, setAvaliacoesPorId] = useState<
        Record<string, string>
    >({});

    const candidatosFiltrados = useMemo(() => {
        return CANDIDATOS_MOCK.filter((candidato) => {
            const matchNome = candidato.nome
                .toLowerCase()
                .includes(search.trim().toLowerCase());
            const matchCategoria =
                filter === "Todos" || candidato.categoria === filter;
            return matchNome && matchCategoria;
        });
    }, [search, filter]);

    const candidatoSelecionado = useMemo(() => {
        if (!selectedId) return null;
        return CANDIDATOS_MOCK.find((c) => c.id === selectedId) ?? null;
    }, [selectedId]);

    const avaliacaoAtual = candidatoSelecionado
        ? (avaliacoesPorId[candidatoSelecionado.id] ?? "")
        : "";

    return (
        <>
            <Header />
            <main className="flex justify-center min-h-[88vh] py-8">
                <div className="flex flex-col w-4/5 gap-6">

                    {/* Seção inicial */}
                    <section className="card flex flex-col gap-4">
                        <h1 className="titulo">
                            Ranking de candidatos: <span>Desenvolvedor Full-Stack</span>
                        </h1>
                        <div className="flex gap-1 items-center">
                            <Clock size={18} color="#172554" />
                            <p className="text-lg text-blue-950 font-(family-name:--font-jost)"> Última atualização: <span className="text-gray-700 font-medium">hoje às 9:00am </span>
                            </p>
                        </div>
                    </section>

                    {/* Seção candidato */}
                    <section
                        className={`grid grid-cols-1 ${
                            candidatoSelecionado
                                ? "lg:grid-cols-[1.45fr_1fr] lg:h-[720px]"
                                : ""
                        } gap-6 items-start`}
                    >
                        {candidatoSelecionado && (
                            <section className="card flex flex-col gap-6 lg:h-full lg:min-h-0 lg:overflow-y-auto">
                                <div className="flex items-center justify-between font-(family-name:--font-instrument-sans)">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center justify-center w-14 h-14 bg-blue-950 rounded-full text-2xl text-white font-semibold">
                                            <p>{obterInicial(candidatoSelecionado.nome)}</p>
                                        </div>
                                        <h2 className="text-2xl font-medium text-blue-950 ">
                                            {candidatoSelecionado.nome}
                                        </h2>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setSelectedId(null)}
                                        aria-label="Fechar detalhes do candidato"
                                        className="text-blue-950 cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* Gráficos de pontuação */}
                                <div className="flex flex-wrap items-start gap-8 px-2 font-(family-name:--font-jost)">
                                    <ScoreRing
                                        value={candidatoSelecionado.hardSkill}
                                        label="Hard-skill"
                                    />
                                    <ScoreRing
                                        value={candidatoSelecionado.softSkill}
                                        label="Soft-skill"
                                    />
                                    <ScoreRing
                                        value={candidatoSelecionado.totalScore}
                                        label="Total"
                                        horizontal
                                    />
                                </div>

                                {/* Informações */}
                                <div className="border border-blue-950/30 rounded-xl p-5 flex flex-col gap-4 text-blue-950">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="border border-blue-950/30 rounded-xl p-4">
                                            <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                                Formação
                                            </h3>
                                            <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                                {candidatoSelecionado.formacaoCurso}
                                            </p>
                                            <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                                {candidatoSelecionado.formacaoInstituicao}
                                            </p>
                                        </div>

                                        <div className="border border-blue-950/30 rounded-xl p-4">
                                            <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                                Experiências
                                            </h3>
                                            <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                                {candidatoSelecionado.experiencias}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-2.5">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Habilidades
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {candidatoSelecionado.habilidades.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="bg-blue-950 text-white px-3 rounded-md font-(family-name:--font-jost) text-sm flex flex-row items-center gap-2 py-1"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-2">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliações do candidato
                                        </h3>
                                        <textarea
                                            rows={4} //altura inicial visível
                                            value={avaliacaoAtual}
                                            onChange={(e) =>
                                                setAvaliacoesPorId((prev) => ({
                                                    ...prev,
                                                    [candidatoSelecionado.id]: e.target.value,
                                                }))
                                            }
                                            placeholder=""
                                            className="w-full rounded-lg border border-blue-950/30 p-3 text-sm text-blue-950 font-(family-name:--font-jost) focus:outline-none focus:border-blue-950 resize-y"
                                        />
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* Seção Ranking */}
                        <section
                            className={`card flex flex-col gap-5 w-full min-h-0 ${
                                candidatoSelecionado ? "lg:h-full lg:overflow-hidden" : ""
                            }`}
                        >
                            <div className="flex flex-col gap-1 shrink-0">
                                <h2 className="text-2xl text-blue-950 font-bold font-(family-name:--font-instrument-sans) flex gap-2 items-center">
                                    Ranking
                                    <span className="font-medium text-xl text-blue-950">
                                        (25 candidatos)
                                    </span>
                                </h2>
                                <p className="text-base font-medium text-gray-600 font-(family-name:--font-jost)">
                                    Ordenado por compatibilidade com a vaga
                                </p>
                            </div>

                            {/* Barra de busca + botão de filtro */}
                            <div className="flex items-center gap-2 w-full shrink-0">
                                <div className="relative">
                                    <Search className="pointer-events-none absolute inset-y-0 left-3.5 my-auto h-4 w-4 text-current" />
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Buscar candidato..."
                                        className="inputFiltro w-full h-10 pl-10!"
                                    />
                                </div>

                                <SelectRoot
                                    value={filter}
                                    onValueChange={(val) => {
                                        if (val) setFilter(String(val));
                                    }}
                                    defaultValue="Todos"
                                >
                                    <SelectTrigger
                                        aria-label="Filtrar candidatos"
                                        className="w-14! h-8! flex items-center justify-center"
                                    >
                                        <Funnel className="h-4 w-4 shrink-0" />
                                        <span className="sr-only"> {/* esconde visualmete o texto do select */}
                                            <SelectValue placeholder="Filtro" />
                                        </span>
                                    </SelectTrigger>

                                    <SelectPortal>
                                        <SelectPositioner>
                                            <SelectPopup>
                                                <SelectItem value="Todos">Todos</SelectItem>
                                                <SelectItem value="Soft-skill">Soft-skill</SelectItem>
                                                <SelectItem value="Hard-skill">Hard-skill</SelectItem>
                                            </SelectPopup>
                                        </SelectPositioner>
                                    </SelectPortal>
                                </SelectRoot>
                            </div>

                            <div
                                className={`flex flex-col gap-3 min-h-0 ${
                                    candidatoSelecionado
                                        ? "lg:overflow-y-auto lg:flex-1 pr-1"
                                        : ""
                                }`}
                            >
                                {candidatosFiltrados.map((candidato) => (
                                    <CardRanking
                                        key={candidato.id}
                                        posicao={candidato.posicao}
                                        nome={candidato.nome}
                                        nota={candidato.nota}
                                        compatibilidade={candidato.compatibilidade}
                                        selected={candidato.id === candidatoSelecionado?.id}
                                        onClick={() => setSelectedId(candidato.id)}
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