"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CardRanking from "@/components/cardRanking/cardRanking";
import Header from "@/components/header/header";
import { ArrowLeft, Clock, Funnel, Search } from "lucide-react";

import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from "@/components/select/select";
import ModalDetalhesCandidato from "@/components/modalDetalhesCandidato/modalDetalhesCandidato";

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
    avaliacaoQuestionario: string;
    avaliacaoCurriculo: string;
    curriculoUrl?: string;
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
        avaliacaoQuestionario: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        avaliacaoCurriculo: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        curriculoUrl: "#",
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
        avaliacaoQuestionario: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        avaliacaoCurriculo: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        curriculoUrl: "#",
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
        avaliacaoQuestionario: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        avaliacaoCurriculo: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        curriculoUrl: "#",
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
        avaliacaoQuestionario: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        avaliacaoCurriculo: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        curriculoUrl: "#",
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
        avaliacaoQuestionario: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        avaliacaoCurriculo: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        curriculoUrl: "#",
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
        avaliacaoQuestionario: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        avaliacaoCurriculo: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        curriculoUrl: "#",
        avaliacaoInicial: "",
    },
];

// Obter inicial
function obterInicial(nome?: string): string {
    const nomeLimpo = nome?.trim() ?? "";
    return nomeLimpo ? nomeLimpo[0].toUpperCase() : "?";
}

// Função para o gráfico circular da porcentagem de compatibilidade
// horizontal = false - apenas no terceiro gráfico ele vai estar true, pois vai definir q a label vai estar ao lado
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
    const strokeDashoffset = circumference - (value / 100) * circumference; // Calcula a porcentagem para o traço azul representar

    return (
        <div
            className={
                horizontal
                    ? "flex items-center gap-3"
                    : "flex flex-col items-center gap-2"
            }
        >
            <div className="relative flex items-center justify-center w-16 h-16">
                {/* -rotate-90 - preenchimento começa no topo */}
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                    {/* círculo cinza */}
                    <circle
                        cx="32"
                        cy="32"
                        r={radius}
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="7"
                    />
                    {/* círculo azul */}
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
                {/* traz o valor percentual no meio do círculo */}
                <span className="absolute text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
                    {value}%
                </span>
            </div>
            {/* traz o "nome" do gráfico */}
            <span className="text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
                {label}
            </span>
        </div>
    );
}

export default function RankingPage() {
    // inicia com o id do candidato na primeira posição já selecionado ou então guarda o id de outro selecionado
    const [selectedId, setSelectedId] = useState<string>(
        CANDIDATOS_MOCK[0]?.id ?? ""
    );
    const [pesquisa, setPesquisa] = useState("");
    const [filter, setFilter] = useState("Geral");

    // Associ o id de cada candidato a avaliação escrita dele - Record, vai salvar duas coisas - o id e a avaliação relacionad aquele id
    const [avaliacoesPorId, setAvaliacoesPorId] = useState<
        Record<string, string>
    >({});

    // useMemo - guarda/memoriza o resultado de um cálculo e só muda quando alguma dependência mudar
    // vai retornar o candidato pesquisado relacionando ao filtro
    const candidatosFiltrados = useMemo(() => {
        const termo = pesquisa.trim().toLowerCase();

        const listaPorNome = CANDIDATOS_MOCK.filter((candidato) =>
            candidato.nome.toLowerCase().includes(termo)
        );

        if (filter === "Hard-skill") {
            return [...listaPorNome].sort((a, b) => b.hardSkill - a.hardSkill);
        }

        if (filter === "Soft-skill") {
            return [...listaPorNome].sort((a, b) => b.softSkill - a.softSkill);
        }

        return [...listaPorNome].sort((a, b) => a.posicao - b.posicao);
    }, [pesquisa, filter]); // nesse caso só vai mudar caso a pesquisa ou o filter mudarem

    // vai buscar o candidato selecionado pelo seu id
    const candidatoSelecionado = useMemo(() => {
        return (
            CANDIDATOS_MOCK.find((c) => c.id === selectedId) ??
            CANDIDATOS_MOCK[0] ??
            null
        );
    }, [selectedId]);

    // vai pegar o texto da avaliação do candidto selecionado, se não encontrar nada, vai vim vazio
    const avaliacaoAtual = candidatoSelecionado
        ? (avaliacoesPorId[candidatoSelecionado.id] ?? "")
        : "";

    const handleSalvarAvaliacao = () => {
        if (!candidatoSelecionado) return;
        setAvaliacoesPorId((prev) => ({
            ...prev,
            [candidatoSelecionado.id]: avaliacaoAtual,
        }));
    };

    const [modalAberto, setModalAberto] = useState(false);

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
                                Ranking de candidatos: <span>Desenvolvedor Full-Stack</span>
                            </h1>
                        </div>
                        <div className="flex gap-1 items-center">
                            <Clock size={18} color="#172554" />
                            <p className="text-lg text-blue-950 font-(family-name:--font-jost)"> Última atualização: <span className="text-gray-700 font-medium">hoje às 9:00am </span>
                            </p>
                        </div>
                    </section>

                    {/* Seção candidato */}
                    <section className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] lg:items-stretch gap-6">
                        {candidatoSelecionado && (
                            <section className="card flex flex-col gap-6">
                                <div className="flex items-center justify-between font-(family-name:--font-instrument-sans)">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center justify-center w-14 h-14 bg-blue-950 rounded-full text-2xl text-white font-semibold">
                                            <p>{obterInicial(candidatoSelecionado.nome)}</p>
                                        </div>
                                        <h2 className="text-2xl font-medium text-blue-950 ">
                                            {candidatoSelecionado.nome}
                                        </h2>
                                    </div>
                                    <button type="button" onClick={() => setModalAberto(true)} className="botaoClaro">
                                        Mais informações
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

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-1.5">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliação do questionário
                                        </h3>
                                        <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                            {candidatoSelecionado.avaliacaoQuestionario}
                                        </p>
                                    </div>

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-1.5">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliação do currículo
                                        </h3>
                                        <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
                                            {candidatoSelecionado.avaliacaoCurriculo}
                                        </p>
                                    </div>

                                    <div className="flex justify-end">
                                        <a
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-semibold underline text-blue-950 font-(family-name:--font-instrument-sans) inline-flex items-center gap-1"
                                        >
                                            Visualizar currículo →
                                        </a>
                                    </div>

                                    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-2">
                                        <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
                                            Avaliações do candidato
                                        </h3>
                                        <textarea
                                            rows={4} //altura inicial visível de 4 linhas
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
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                className="botaoEscuro"
                                                onClick={handleSalvarAvaliacao}
                                            >
                                                Salvar avaliação
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* Seção Ranking */}
                        <section className="card flex flex-col gap-5 w-full min-h-0 lg:h-0 lg:min-h-full lg:overflow-hidden">
                            <div className="flex flex-col gap-1 ">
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
                            <div className="flex items-center gap-2 w-full ">
                                <div className="relative">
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
                                        <span className="sr-only"> {/* esconde visualmete o texto do select */}
                                            <SelectValue placeholder="Filtro" />
                                        </span>
                                    </SelectTrigger>

                                    <SelectPortal>
                                        <SelectPositioner>
                                            <SelectPopup>
                                                <SelectItem value="Geral">Geral</SelectItem>
                                                <SelectItem value="Soft-skill">Soft-skill</SelectItem>
                                                <SelectItem value="Hard-skill">Hard-skill</SelectItem>
                                            </SelectPopup>
                                        </SelectPositioner>
                                    </SelectPortal>
                                </SelectRoot>
                            </div>

                            <div className="flex flex-col gap-3 min-h-0 lg:overflow-y-auto lg:flex-1 pr-1">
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
                    
                    <ModalDetalhesCandidato
                            aberto={modalAberto}
                            onClose={() => setModalAberto(false)}
                            candidato={candidatoSelecionado}
                        />
                </div>
            </main>
        </>
    );
}