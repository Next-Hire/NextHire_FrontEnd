'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, X } from 'lucide-react';

export type TipoQuestaoModal = 'alternativa' | 'verdadeiro_falso' | 'dissertativa';

export interface QuestaoRespondida {
    id: string;
    enunciado: string;
    resposta: string;
    tipo?: TipoQuestaoModal;
    alternativas?: string[];
    respostaVerdadeiroFalso?: boolean;
}

export interface BlocoQuestionario {
    id: string;
    titulo: string;
    totalQuestoes: number;
    respondidas: number;
    questoes: QuestaoRespondida[];
}

export interface ProjetoCandidato {
    id: string;
    nome: string;
    descricao: string;
    tecnologias?: string[];
    link?: string;
}

export interface AnotacaoCandidato {
    id: string;
    autor: string;
    texto: string;
}

export interface ComentarioCandidato {
    id: string;
    autor: string;
    texto: string;
}

export interface RedeSocialCandidato {
    nome: string;
    url: string;
}

export interface CandidatoDetalhesModal {
    nome: string;
    email?: string;
    telefone?: string;
    sobre?: string;
    redesSociais?: RedeSocialCandidato[];
    cargo?: string;
    nota?: string | number;
    idade?: string | number;
    localidade?: string;
    formacaoCurso?: string;
    formacaoInstituicao?: string;
    experiencias?: string;
    habilidades: string[];
    projetos?: ProjetoCandidato[];
    anotacoesEntrevistas?: AnotacaoCandidato[];
    comentarios?: ComentarioCandidato[];
    avaliacaoQuestionario: string;
    avaliacaoCurriculo: string;
    curriculoUrl?: string;
    questionarios?: BlocoQuestionario[];
}

interface ModalDetalhesCandidatoProps {
    aberto: boolean;
    onClose: () => void;
    candidato: CandidatoDetalhesModal | null;
}

type SecaoSobreId =
    | 'info_gerais'
    | 'projetos'
    | 'habilidades'
    | 'formacao'
    | 'anotacoes'
    | 'comentarios';

const QUESTIONARIOS_MOCK: BlocoQuestionario[] = [
    {
        id: 'tecnico',
        titulo: 'Perguntas técnicas',
        totalQuestoes: 3,
        respondidas: 3,
        questoes: [
            {
                id: 't-1',
                tipo: 'alternativa',
                enunciado: 'Quais seriam algumas boas práticas para melhorar o SEO de uma solução web?',
                alternativas: [
                    'A) Usar apenas divs sem título ou meta tags',
                    'B) Utilizar tags HTML semânticas, atributos alt descritivos, meta tags e boa performance',
                    'C) Bloquear a indexação de todas as rotas públicas no robots.txt',
                    'D) Carregar todas as imagens sem compressão e sem dimensões definidas',
                ],
                resposta:
                    'B) Utilizar tags HTML semânticas, atributos alt descritivos, meta tags e boa performance',
            },
            {
                id: 't-2',
                tipo: 'verdadeiro_falso',
                enunciado:
                    'Uma chamada assíncrona permite aguardar operações de I/O ou requisições HTTP sem bloquear a execução principal.',
                respostaVerdadeiroFalso: true,
                resposta: 'Verdadeiro',
            },
            {
                id: 't-3',
                tipo: 'dissertativa',
                enunciado: 'No contexto de desenvolvimento de APIs REST, para que serve um controller?',
                resposta:
                    'Recebe a requisição HTTP, valida e encaminha os dados para a camada de serviço e devolve a resposta adequada ao cliente.',
            },
        ],
    },
    {
        id: 'comportamental',
        titulo: 'Perguntas comportamentais',
        totalQuestoes: 3,
        respondidas: 3,
        questoes: [
            {
                id: 'c-1',
                tipo: 'alternativa',
                enunciado: 'Como você costuma agir ao lidar com prioridades conflitantes em prazos apertados?',
                alternativas: [
                    'A) Trabalhar sem avisar e entregar partes incompletas sem alinhamento',
                    'B) Alinhar impacto e urgência com o time e liderança, comunicando riscos cedo',
                    'C) Ignorar o prazo mais curto e focar apenas na tarefa mais fácil',
                    'D) Esperar cobrança para reordenar as entregas',
                ],
                resposta:
                    'B) Alinhar impacto e urgência com o time e liderança, comunicando riscos cedo',
            },
            {
                id: 'c-2',
                tipo: 'verdadeiro_falso',
                enunciado:
                    'Comunicar atrasos ou bloqueios assim que eles surgem ajuda a replanejar escopo e expectativas com mais transparência.',
                respostaVerdadeiroFalso: true,
                resposta: 'Verdadeiro',
            },
            {
                id: 'c-3',
                tipo: 'dissertativa',
                enunciado: 'Conte como você lida com feedbacks construtivos em revisões de código ou entregas.',
                resposta:
                    'Encaro como oportunidade de melhoria técnica e de clareza, tirando dúvidas objetivas e aplicando os ajustes nos próximos ciclos.',
            },
        ],
    },
    {
        id: 'situacional',
        titulo: 'Perguntas situacionais',
        totalQuestoes: 3,
        respondidas: 3,
        questoes: [
            {
                id: 's-1',
                tipo: 'alternativa',
                enunciado:
                    'O que você faz primeiro ao identificar um gargalo de performance pouco antes de uma entrega?',
                alternativas: [
                    'A) Reescrever o sistema inteiro do zero antes da entrega',
                    'B) Medir o tempo de resposta, isolar a causa raiz e aplicar correção pontual testada',
                    'C) Desativar logs e monitoramento para esconder o problema',
                    'D) Adiar a entrega sem investigar onde está a lentidão',
                ],
                resposta:
                    'B) Medir o tempo de resposta, isolar a causa raiz e aplicar correção pontual testada',
            },
            {
                id: 's-2',
                tipo: 'verdadeiro_falso',
                enunciado:
                    'Em incidentes de lentidão em produção, medir e reproduzir o gargalo antes de alterar várias partes evita introduzir novos bugs.',
                respostaVerdadeiroFalso: true,
                resposta: 'Verdadeiro',
            },
            {
                id: 's-3',
                tipo: 'dissertativa',
                enunciado:
                    'Descreva como você avalia o risco antes de aplicar uma correção urgente perto de um deploy.',
                resposta:
                    'Verifico o impacto direto na funcionalidade afetada, reviso possíveis efeitos colaterais em fluxos próximos e valido com testes antes de liberar.',
            },
        ],
    },
];

const PROJETOS_MOCK: ProjetoCandidato[] = [
    {
        id: 'proj-1',
        nome: 'Portal de Gestão de Vagas',
        descricao:
            'Aplicação web para acompanhamento de candidaturas, filtros de vagas e visualização de etapas seletivas.',
        tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    },
];

const ANOTACOES_MOCK: AnotacaoCandidato[] = [
    {
        id: 'an-1',
        autor: 'G. Souza',
        texto: 'Um bom possível futuro contratado, demonstrou saber SQL, Next.js, C# e ASP.NET Core! Boa clareza ao explicar decisões técnicas.',
    },
    {
        id: 'an-2',
        autor: 'J. Emiliano',
        texto: 'Não demonstrou profundidade sobre como aplica IA no dia a dia para o cargo pretendido.',
    },
];

const COMENTARIOS_MOCK: ComentarioCandidato[] = [
    {
        id: 'aval-questionario',
        autor: 'Avaliação do questionário - Sistema',
        texto:
            'Demonstra boa base teórica e clareza nas respostas técnicas e comportamentais, com espaço para aprofundar exemplos práticos em cenários de maior pressão.',
    },
    {
        id: 'aval-curriculo',
        autor: 'Avaliação do currículo - Sistema',
        texto:
            'Currículo bem estruturado, com histórico coerente com a área pretendida e projetos relevantes para a vaga.',
    },
];

function obterInicial(nome: string) {
    return nome.trim().charAt(0).toUpperCase() || 'C';
}

export default function ModalDetalhesCandidato({
    aberto,
    onClose,
    candidato,
}: ModalDetalhesCandidatoProps) {
    const [abaAtiva, setAbaAtiva] = useState<'questionario' | 'sobre'>('questionario');
    const [blocoSelecionadoId, setBlocoSelecionadoId] = useState<string>('tecnico');
    const [secaoSobre, setSecaoSobre] = useState<SecaoSobreId>('info_gerais');

    useEffect(() => {
        if (!aberto) return;

        // Tecla esc fecha o modal
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [aberto, onClose]);

    if (!aberto || !candidato || typeof document === 'undefined') return null;

    const blocos =
        candidato.questionarios && candidato.questionarios.length > 0
            ? candidato.questionarios
            : QUESTIONARIOS_MOCK;

    // Pega o id do bloco selecionado, se não tiver ele usa a primeira posição
    const blocoAtual =
        blocos.find((bloco) => bloco.id === blocoSelecionadoId) ?? blocos[0];

    const projetos =
        candidato.projetos && candidato.projetos.length > 0
            ? candidato.projetos
            : PROJETOS_MOCK;

    const anotacoes =
        candidato.anotacoesEntrevistas && candidato.anotacoesEntrevistas.length > 0
            ? candidato.anotacoesEntrevistas
            : ANOTACOES_MOCK;

    const comentarios: ComentarioCandidato[] =
        candidato.comentarios && candidato.comentarios.length > 0
            ? candidato.comentarios
            : COMENTARIOS_MOCK;

    const redesSociais =
        candidato.redesSociais && candidato.redesSociais.length > 0
            ? candidato.redesSociais
            : [
                { nome: 'LinkedIn', url: '#' },
                { nome: 'Instagram', url: '#' },
                { nome: 'X', url: '#' },
                { nome: 'GitHub', url: '#' },
                { nome: 'YouTube', url: '#' },
            ];

    const itensMenuSobre: {
        id: SecaoSobreId;
        titulo: string;
        subtitulo: string;
        separadorApos?: boolean;
    }[] = [
            {
                id: 'info_gerais',
                titulo: 'Informações gerais',
                subtitulo: 'Informações básicas do candidato',
            },
            {
                id: 'projetos',
                titulo: 'Projetos',
                subtitulo: 'Projetos práticos do candidato',
            },
            {
                id: 'habilidades',
                titulo: 'Habilidades',
                subtitulo: 'Habilidades do candidato',
            },
            {
                id: 'formacao',
                titulo: 'Formação acadêmica',
                subtitulo: 'Formação do candidato',
                separadorApos: true,
            },
            {
                id: 'anotacoes',
                titulo: 'Anotações de entrevistas',
                subtitulo: `${anotacoes.length} ${anotacoes.length === 1 ? 'anotação' : 'anotações'}`,
            },
            {
                id: 'comentarios',
                titulo: 'Comentários',
                subtitulo: `${comentarios.length} ${comentarios.length === 1 ? 'comentário' : 'comentários'}`,
            },
        ];

    const modal = (
        <div
            role="dialog" // traz acessibilidade
            aria-modal="true" // indica que é um modal - bloqueia o restante da página por trás como inativo/inacessível até fechar.
            aria-labelledby="titulo-modal-candidato"
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/35 backdrop-blur-md p-3 sm:p-5 overflow-y-auto"
        >
            <div
                onClick={(e) => e.stopPropagation()} //impede que os cliques dentro do modal fechem ele
                className="w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-blue-950/15 p-4 sm:p-6 flex flex-col gap-5 text-blue-950"
            >
                {/* Cabeçalho */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-blue-950/15">
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-100 text-blue-950 text-xl sm:text-2xl font-semibold font-(family-name:--font-instrument-sans) shrink-0">
                            {obterInicial(candidato.nome)}
                        </div>

                        <div className="flex flex-col gap-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2
                                    id="titulo-modal-candidato"
                                    className="text-xl sm:text-2xl font-bold font-(family-name:--font-instrument-sans) text-blue-950"
                                >
                                    {candidato.nome}
                                </h2>
                            </div>

                            <p className="text-xs sm:text-sm font-medium text-blue-950/80 font-(family-name:--font-jost)">
                                {candidato.cargo ?? 'Desenvolvedor Full-Stack Jr.'}
                                {candidato.nota !== undefined && (
                                    <>
                                        {' · '}
                                        <span className="font-semibold text-blue-950">
                                            Nota: {candidato.nota}
                                        </span>
                                    </>
                                )}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blue-950/75 font-(family-name:--font-jost)">
                                {candidato.idade !== undefined && candidato.idade !== null && (
                                    <span>{candidato.idade} anos</span>
                                )}
                                {candidato.idade !== undefined &&
                                    candidato.idade !== null &&
                                    candidato.localidade && <span>|</span>}
                                <span>{candidato.localidade ?? 'Localidade não informada'}</span>
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar modal"
                        className="p-1.5 rounded-lg text-blue-950/70 hover:text-blue-950 hover:bg-blue-50 transition-colors cursor-pointer shrink-0"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Abas principais */}
                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setAbaAtiva('questionario')}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold font-(family-name:--font-instrument-sans) transition-colors cursor-pointer ${abaAtiva === 'questionario'
                            ? 'bg-blue-950 text-white'
                            : 'bg-white text-blue-950 border border-blue-950/30 hover:bg-blue-50/50'
                            }`}
                    >
                        Questionário
                    </button>

                    <button
                        type="button"
                        onClick={() => setAbaAtiva('sobre')}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold font-(family-name:--font-instrument-sans) transition-colors cursor-pointer ${abaAtiva === 'sobre'
                            ? 'bg-blue-950 text-white'
                            : 'bg-white text-blue-950 border border-blue-950/30 hover:bg-blue-50/50'
                            }`}
                    >
                        Sobre o candidato
                    </button>
                </div>

                {/* Aba Questionário */}
                {abaAtiva === 'questionario' && (
                    <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-4 items-start">
                        <aside className="border border-blue-950/20 rounded-xl p-2 flex flex-col gap-1.5 bg-white">
                            {blocos.map((bloco) => {
                                const ativo = bloco.id === blocoAtual.id;

                                return (
                                    <button
                                        key={bloco.id}
                                        type="button"
                                        onClick={() => setBlocoSelecionadoId(bloco.id)}
                                        className={`w-full flex items-center justify-between gap-2 text-left p-3 rounded-lg transition-colors cursor-pointer ${ativo
                                            ? 'bg-blue-200/75 text-blue-950 font-semibold'
                                            : 'hover:bg-blue-50/70 text-blue-950/85'
                                            }`}
                                    >
                                        <div className="flex flex-col gap-0.5 min-w-0">
                                            <span className="text-sm font-semibold font-(family-name:--font-instrument-sans) truncate">
                                                {bloco.titulo}
                                            </span>
                                            <span className="text-xs text-blue-950/70 font-(family-name:--font-jost)">
                                                {bloco.totalQuestoes} questões
                                            </span>
                                        </div>
                                        <ChevronRight className="w-4 h-4 shrink-0 text-blue-950/70" />
                                    </button>
                                );
                            })}
                        </aside>

                        <div className="border border-blue-950/20 rounded-xl p-4 sm:p-5 flex flex-col gap-4 bg-white">
                            <div className="flex flex-col gap-0.5">
                                <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                    {blocoAtual.titulo}
                                </h3>
                                <p className="text-xs sm:text-sm text-blue-950/70 font-(family-name:--font-jost)">
                                    {blocoAtual.totalQuestoes} questões · {blocoAtual.respondidas} respondidas
                                </p>
                            </div>

                            <div className="flex flex-col gap-3.5">
                                {blocoAtual.questoes.map((questao, index) => (
                                    <div
                                        key={questao.id}
                                        className="border border-blue-950/15 rounded-xl p-3.5 sm:p-4 flex flex-col gap-2.5"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-start gap-3 min-w-0">
                                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-950 text-xs font-bold font-(family-name:--font-instrument-sans) shrink-0 mt-0.5">
                                                    {index + 1}
                                                </span>
                                                <p className="text-sm sm:text-base font-semibold font-(family-name:--font-instrument-sans) text-blue-950">
                                                    {questao.enunciado}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="bg-blue-50/70 rounded-lg p-3 sm:ml-10">
                                            <p className="text-xs sm:text-sm leading-relaxed text-blue-950/90 font-(family-name:--font-jost)">
                                                {questao.resposta}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Aba Sobre o candidato */}
                {abaAtiva === 'sobre' && (
                    <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-4 items-start">
                        <aside className="border border-blue-950/20 rounded-xl p-2 flex flex-col gap-1.5 bg-white">
                            {itensMenuSobre.map((item) => {
                                const ativa = secaoSobre === item.id;

                                return (
                                    <div key={item.id} className="flex flex-col">
                                        <button
                                            type="button"
                                            onClick={() => setSecaoSobre(item.id)}
                                            className={`w-full flex items-center justify-between gap-2 text-left p-3 rounded-lg transition-colors cursor-pointer ${ativa
                                                ? 'bg-blue-200/75 text-blue-950 font-semibold'
                                                : 'hover:bg-blue-50/70 text-blue-950/85'
                                                }`}
                                        >
                                            <div className="flex flex-col gap-0.5 min-w-0">
                                                <span className="text-sm font-semibold font-(family-name:--font-instrument-sans) truncate">
                                                    {item.titulo}
                                                </span>
                                                <span className="text-xs text-blue-950/70 font-(family-name:--font-jost) truncate">
                                                    {item.subtitulo}
                                                </span>
                                            </div>
                                            <ChevronRight className="w-4 h-4 shrink-0 text-blue-950/70" />
                                        </button>
                                        {item.separadorApos && (
                                            <hr className="my-1.5 border-blue-950/15" />
                                        )}
                                    </div>
                                );
                            })}
                        </aside>

                        <div className="border border-blue-950/20 rounded-xl p-4 sm:p-5 flex flex-col gap-4 bg-white">
                            {secaoSobre === 'info_gerais' && (
                                <>
                                    <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                        Informações gerais do candidato
                                    </h3>

                                    <div className="flex flex-col gap-1">
                                        <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                            Nome completo
                                        </h4>
                                        <p className="text-sm text-blue-950/85 font-(family-name:--font-jost)">
                                            {candidato.nome}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                            Sobre
                                        </h4>
                                        <p className="text-sm leading-relaxed text-blue-950/85 font-(family-name:--font-jost)">
                                            {candidato.sobre ?? candidato.avaliacaoCurriculo}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                            Redes sociais
                                        </h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-(family-name:--font-jost)">
                                            {redesSociais.map((rede) => (
                                                <a
                                                    key={rede.nome}
                                                    href={rede.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-800 no-underline hover:opacity-80"
                                                >
                                                    {rede.nome}
                                                </a>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                            Informações de contato
                                        </h4>
                                        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-(family-name:--font-jost)">
                                            <div>
                                                <p className="font-semibold text-blue-950">Email:</p>
                                                <p className="text-blue-950/85">
                                                    {candidato.email ?? 'candidato@email.com'}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-blue-950">Telefone:</p>
                                                <p className="text-blue-950/85">
                                                    {candidato.telefone ?? '(11) 99999-9999'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {secaoSobre === 'projetos' && (
                                <>
                                    <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                        Projetos práticos
                                    </h3>
                                    <div className="flex flex-col gap-3">
                                        {projetos.map((proj) => (
                                            <div
                                                key={proj.id}
                                                className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-2"
                                            >
                                                <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                                    {proj.nome}
                                                </h4>
                                                <p className="text-sm text-blue-950/85 font-(family-name:--font-jost)">
                                                    {proj.descricao}
                                                </p>
                                                {proj.tecnologias && proj.tecnologias.length > 0 && (
                                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                                        {proj.tecnologias.map((tech) => (
                                                            <span
                                                                key={tech}
                                                                className="bg-blue-100 text-blue-950 px-2.5 py-0.5 rounded-md text-xs font-medium font-(family-name:--font-jost)"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {secaoSobre === 'habilidades' && (
                                <>
                                    <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                        Habilidades
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {candidato.habilidades.map((skill) => (
                                            <span
                                                key={skill}
                                                className="bg-blue-950 text-white px-3 py-1 rounded-md font-(family-name:--font-jost) text-sm"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </>
                            )}

                            {secaoSobre === 'formacao' && (
                                <>
                                    <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                        Formação acadêmica
                                    </h3>
                                    <div className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-1">
                                        <p className="text-sm font-semibold text-blue-950 font-(family-name:--font-jost)">
                                            {candidato.formacaoCurso ?? 'Formação não informada'}
                                        </p>
                                        <p className="text-sm text-blue-950/80 font-(family-name:--font-jost)">
                                            {candidato.formacaoInstituicao ?? 'Instituição não informada'}
                                        </p>
                                    </div>
                                    <div className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-1">
                                        <h4 className="text-sm font-semibold font-(family-name:--font-instrument-sans)">
                                            Experiências
                                        </h4>
                                        <p className="text-sm text-blue-950/85 font-(family-name:--font-jost)">
                                            {candidato.experiencias ?? 'Experiências não informadas'}
                                        </p>
                                    </div>
                                    {candidato.curriculoUrl && (
                                        <div className="flex justify-end">
                                            <a
                                                href={candidato.curriculoUrl}
                                                target="_blank"  // abre o currículo em uma nova aba ou janela do navegador
                                                rel="noopener noreferrer" // medida de segurança e privacidade ao abrir links externos em nova aba
                                                className="text-sm font-semibold underline text-blue-950 font-(family-name:--font-instrument-sans)"
                                            >
                                                Visualizar currículo →
                                            </a>
                                        </div>
                                    )}
                                </>
                            )}

                            {secaoSobre === 'anotacoes' && (
                                <>
                                    <div className="flex flex-col gap-0.5">
                                        <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                            Anotações
                                        </h3>
                                        <p className="text-xs sm:text-sm text-blue-950/70 font-(family-name:--font-jost)">
                                            {anotacoes.length} {anotacoes.length === 1 ? 'anotação' : 'anotações'} sobre o candidato
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-3.5">
                                        {anotacoes.map((item) => {

                                            return (
                                                <div
                                                    key={item.id}
                                                    className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-2.5"
                                                >
                                                    <div className="flex items-center justify-between gap-2">
                                                        <div className="flex items-center gap-2.5">
                                                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-950 text-xs font-bold font-(family-name:--font-instrument-sans)">
                                                                {obterInicial(item.autor)}
                                                            </span>
                                                            <span className="text-sm font-bold font-(family-name:--font-instrument-sans)">
                                                                {item.autor}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="bg-blue-50/70 rounded-lg p-3">
                                                        <p className="text-xs sm:text-sm leading-relaxed text-blue-950/90 font-(family-name:--font-jost)">
                                                            {item.texto}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </>
                            )}

                            {secaoSobre === 'comentarios' && (
                                <>
                                    <div className="flex flex-col gap-0.5">
                                        <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                            Comentários gerais sobre o candidato
                                        </h3>
                                        <p className="text-xs sm:text-sm text-blue-950/70 font-(family-name:--font-jost)">
                                            {comentarios.length} {comentarios.length === 1 ? 'anotação' : 'anotações'} sobre o candidato
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-3.5">
                                        {comentarios.map((com) => (
                                            <div
                                                key={com.id}
                                                className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-2.5"
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-950 text-xs font-bold font-(family-name:--font-instrument-sans)">
                                                        {obterInicial(com.autor)}
                                                    </span>
                                                    <span className="text-sm font-bold font-(family-name:--font-instrument-sans)">
                                                        {com.autor}
                                                    </span>
                                                </div>

                                                <div className="bg-blue-50/70 rounded-lg p-3">
                                                    <p className="text-xs sm:text-sm leading-relaxed text-blue-950/90 font-(family-name:--font-jost)">
                                                        {com.texto}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    return createPortal(modal, document.body);
}