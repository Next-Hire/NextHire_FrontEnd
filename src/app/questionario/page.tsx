'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header/header';
import { ArrowLeft } from 'lucide-react';
import './questionario.css';

type TipoPergunta = 'multipla_escolha' | 'verdadeiro_falso' | 'dissertativa';

interface OpcaoPergunta {
    id: string;
    texto: string;
}

interface PerguntaBase {
    id: string;
    enunciado: string;
}

interface PerguntaMultiplaEscolha extends PerguntaBase {
    tipo: 'multipla_escolha';
    opcoes: OpcaoPergunta[];
}

interface PerguntaVerdadeiroFalso extends PerguntaBase {
    tipo: 'verdadeiro_falso';
}

interface PerguntaDissertativa extends PerguntaBase {
    tipo: 'dissertativa';
    placeholder?: string;
}

type PerguntaQuestionario =
    | PerguntaMultiplaEscolha
    | PerguntaVerdadeiroFalso
    | PerguntaDissertativa;

type RespostaValor = string;

const OPCOES_VF: OpcaoPergunta[] = [
    { id: 'true', texto: 'Verdadeiro' },
    { id: 'false', texto: 'Falso' },
];

const PERGUNTAS_MOCK: PerguntaQuestionario[] = [
    {
        id: 'p-1',
        tipo: 'multipla_escolha',
        enunciado: 'Quais seriam algumas boas práticas para melhorar o SEO de uma solução web?',
        opcoes: [
            {
                id: 'opcao-1',
                texto: 'Utilizar tags semânticas adequadas, títulos descritivos, meta tags bem configuradas e boa performance de carregamento.',
            },
            {
                id: 'opcao-2',
                texto: 'Ocultar palavras-chave com a mesma cor do fundo para aumentar a relevância nos buscadores.',
            },
            {
                id: 'opcao-3',
                texto: 'Colocar todo o conteúdo principal dentro de imagens sem texto alternativo.',
            },
            {
                id: 'opcao-4',
                texto: 'Bloquear o acesso dos robôs de indexação a todas as páginas públicas.',
            },
            {
                id: 'opcao-5',
                texto: 'Repetir o mesmo título genérico em todas as rotas do site.',
            },
        ],
    },
    {
        id: 'p-2',
        tipo: 'verdadeiro_falso',
        enunciado: 'O uso de atributos semânticos e rótulos acessíveis ajuda tanto leitores de tela quanto a organização estrutural da página.',
    },
    {
        id: 'p-3',
        tipo: 'dissertativa',
        enunciado: 'Como você costuma estruturar componentes reutilizáveis e tipados em projetos React / Next.js?',
        placeholder: 'Escreva sua resposta aqui...',
    },
    {
        id: 'p-4',
        tipo: 'multipla_escolha',
        enunciado: 'Ao lidar com formulários em React, qual é a vantagem de controlar o estado nos inputs?',
        opcoes: [
            {
                id: 'opcao-a',
                texto: 'Permite validar, formatar e sincronizar os valores com o estado da aplicação de forma previsível.',
            },
            {
                id: 'opcao-b',
                texto: 'Impede que o usuário envie o formulário usando a tecla Enter.',
            },
            {
                id: 'opcao-c',
                texto: 'Elimina a necessidade de tipar os eventos ou os dados enviados.',
            },
        ],
    },
    {
        id: 'p-5',
        tipo: 'verdadeiro_falso',
        enunciado: 'Em uma abordagem mobile-first, classes sem prefixo de breakpoint se aplicam inicialmente às telas menores.',
    },
    {
        id: 'p-6',
        tipo: 'dissertativa',
        enunciado: 'Descreva brevemente uma situação em que você precisou investigar e resolver um problema de interface ou layout.',
        placeholder: 'Compartilhe sua experiência...',
    },
];

export default function QuestionarioPage() {
    const router = useRouter();

    const [respostas, setRespostas] = useState<Record<string, RespostaValor>>({});

    const totalPerguntas = PERGUNTAS_MOCK.length;
    const perguntasRespondidas = PERGUNTAS_MOCK.filter(
        (pergunta) => (respostas[pergunta.id] ?? '').trim().length > 0
    ).length;

    const percentualProgresso =
        totalPerguntas > 0 ? Math.round((perguntasRespondidas / totalPerguntas) * 100) : 0;

    const definirResposta = (perguntaId: string, valor: string) => {
        setRespostas((prev) => ({
            ...prev,
            [perguntaId]: valor,
        }));
    };

    const envioFormulario = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <>
            <Header />
            <main className="containerQuestionarioMain">
                <div className="layoutGuide">
                    <h1 className='titulo flex justify-center'>Questionário</h1>
                    <section className="card flex flex-col gap-6">

                        {/* Formulário com todas as perguntas em sequência */}
                        <form onSubmit={envioFormulario} className="flex flex-col gap-8">
                            <div className="flex flex-col gap-8">
                                {PERGUNTAS_MOCK.map((pergunta, index) => {
                                    const respostaAtual = respostas[pergunta.id] ?? '';

                                    return (
                                        <div
                                            key={pergunta.id}
                                            className="flex flex-col gap-4 pb-6 border-b border-[#D5E3F5] last:border-b-0 last:pb-0"
                                        >
                                            {/* Pergunta */}
                                            <div className="flex flex-col gap-1">
                                                <p className='text-[#5265A3]'>
                                                    Pergunta <span>{index + 1}</span> de <span>{totalPerguntas}</span>
                                                </p>
                                                <h2 className='text-2xl font-bold text-blue-950'>
                                                    {pergunta.enunciado}
                                                </h2>
                                            </div>

                                            {/* Alternativas ou Verdadeiro/Falso */}
                                            {(pergunta.tipo === 'multipla_escolha' ||
                                                pergunta.tipo === 'verdadeiro_falso') && (
                                                <div className="flex flex-col gap-3">
                                                    {(pergunta.tipo === 'multipla_escolha'
                                                        ? pergunta.opcoes
                                                        : OPCOES_VF
                                                    ).map((opcao) => {
                                                        const selecionada = respostaAtual === opcao.id;

                                                        return (
                                                            <label
                                                                key={opcao.id}
                                                                htmlFor={`${pergunta.id}-${opcao.id}`}
                                                                className={`flex items-center gap-4 p-4 rounded-md border cursor-pointer transition-colors font-(family-name:--font-jost) ${selecionada
                                                                    ? 'border-blue-950 bg-blue-50/60'
                                                                    : 'border-[#D5E3F5] hover:bg-blue-50/30'
                                                                    }`}
                                                            >
                                                                <input
                                                                    id={`${pergunta.id}-${opcao.id}`}
                                                                    type="radio"
                                                                    name={`pergunta-${pergunta.id}`}
                                                                    value={opcao.id}
                                                                    checked={selecionada}
                                                                    onChange={(e) =>
                                                                        definirResposta(pergunta.id, e.target.value)
                                                                    }
                                                                    className="w-5 h-5 accent-blue-950 cursor-pointer shrink-0"
                                                                />
                                                                <span className="text-lg leading-relaxed text-blue-950">
                                                                    {opcao.texto}
                                                                </span>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            {/* Dissertativa */}
                                            {pergunta.tipo === 'dissertativa' && (
                                                <textarea
                                                    value={respostaAtual}
                                                    onChange={(e) =>
                                                        definirResposta(pergunta.id, e.target.value)
                                                    }
                                                    placeholder={pergunta.placeholder ?? 'Digite sua resposta...'}
                                                    rows={5}
                                                    className="w-full p-4 rounded-md border border-[#D5E3F5] focus:border-blue-950 focus:outline-none font-(family-name:--font-jost) text-lg leading-relaxed text-blue-950 resize-y"
                                                />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Progresso */}
                            <div className="flex flex-col gap-2">
                                <span className="flex justify-center text-base font-medium text-blue-950 font-(family-name:--font-jost)">
                                    {percentualProgresso}% concluído ({perguntasRespondidas}/{totalPerguntas})
                                </span>
                                <div className="w-full h-3 bg-blue-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-950 transition-all duration-300"
                                        style={{ width: `${percentualProgresso}%` }}
                                    />
                                </div>
                            </div>

                            {/* Botão principal */}
                            <button
                                type="submit"
                                className='flex flex-row justify-center items-center bg-blue-950 rounded-md text-white px-6 py-1 gap-2 h-12 font-(family-name:--font-instrument-sans) font-semibold shadow-md cursor-pointer hover:animate-pulse'
                            >
                                Finalizar questionário
                            </button>
                        </form>
                    </section>
                </div>
            </main>
        </>
    );
}