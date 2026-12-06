'use client';

import { useState } from 'react';
import { MoveRight, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export type PerguntaQuestionario = {
    id: string;
    enunciado: string;
    alternativas: string[];
};

const PERGUNTAS_INICIAIS_MOCK: PerguntaQuestionario[] = [
    {
        id: '1',
        enunciado: '1. Como você lida com projetos quando está sob pressão?',
        alternativas: [
            'a) Lido bem;',
            'b) Lido quase bem;',
            'c) Lido pouco bem;',
            'd) Lido mal;',
        ],
    },
    {
        id: '2',
        enunciado: '1. Como você lida com projetos quando está sob pressão?',
        alternativas: [
            'a) Lido bem;',
            'b) Lido quase bem;',
            'c) Lido pouco bem;',
            'd) Lido mal;',
        ],
    },
    {
        id: '3',
        enunciado: '1. Como você lida com projetos quando está sob pressão?',
        alternativas: [
            'a) Lido bem;',
            'b) Lido quase bem;',
            'c) Lido pouco bem;',
            'd) Lido mal;',
        ],
    },
];

type ModalQuestionarioProps = {
    aberto: boolean;
    onClose: () => void;
    onAprovar?: (perguntas: PerguntaQuestionario[]) => void;
};

export default function ModalQuestionario({
    aberto,
    onClose,
    onAprovar,
}: ModalQuestionarioProps) {
    const [perguntas] =
        useState<PerguntaQuestionario[]>(PERGUNTAS_INICIAIS_MOCK);

    const router = useRouter();

    const handleAprovar = () => {
        onAprovar?.(perguntas);
        router.push("/vagas");
    };

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-blue-950/40 backdrop-blur-[3px] p-4 transition-all duration-300 ease-out ${
                aberto
                    ? 'opacity-100 visible pointer-events-auto'
                    : 'opacity-0 invisible pointer-events-none'
            }`}
            onClick={onClose}
            aria-hidden={!aberto}
        >
            <div
                className={`card w-full max-w-2xl max-h-[90vh] p-8 flex flex-col gap-4 overflow-y-auto transition-all duration-300 ease-out ${
                    aberto
                        ? 'opacity-100 scale-100 translate-y-0'
                        : 'opacity-0 scale-95 translate-y-4'
                }`}
                onClick={(e) => e.stopPropagation()} // impede de um clique sem querer dentro do card do modal o feche, o card só vai fechar se clicar no x ou fora dele
            >
                {/* Cabeçalho */}
                <div className='relative flex items-center justify-center pb-1'>
                    <h3 className='titulo'>
                        Questionário
                    </h3>
                    <button
                        type='button'
                        onClick={onClose}
                        aria-label='Fechar modal'
                        className='absolute right-0 top-1/2 -translate-y-1/2 text-blue-950 hover:opacity-75 cursor-pointer'
                    >
                        <X className='w-5 h-5' />
                    </button>
                </div>

                {/* Lista de questões */}
                <div className='border border-blue-950/30 rounded-xl p-4 flex flex-col gap-3.5 max-h-80 overflow-y-auto'>
                    {perguntas.map((pergunta) => (
                        <div
                            key={pergunta.id}
                            className='border border-blue-950/50 rounded-lg px-4 py-3 text-blue-950 font-(family-name:--font-jost) text-sm leading-relaxed'
                        >
                            <p className='font-medium'>{pergunta.enunciado}</p>
                            <ul className='pl-4 mt-1 flex flex-col gap-0.5'>
                                {pergunta.alternativas.map((alt) => (
                                    <li key={alt}>{alt}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Nova questão + ações */}
                <div className='flex flex-col gap-3'>
                    <textarea
                        rows={3}
                        placeholder='Escreva uma questão...'
                        className='w-full rounded-lg border border-blue-950/30 p-3 text-sm text-blue-950 font-(family-name:--font-jost) focus:outline-none focus:border-blue-950    '
                    />

                    <div className='flex flex-col items-end gap-4'>
                        <button
                            type='button'
                            className='botaoClaro text-sm cursor-pointer'
                        >
                            Salvar questão
                        </button>

                        <button
                            type='button'
                            className='text-base font-semibold underline text-blue-950 font-(family-name:--font-instrument-sans) inline-flex items-center gap-2 pt-1 cursor-pointer'
                        >
                            Gerar mais perguntas
                            <MoveRight size={18}/>
                        </button>

                        <button
                            type='button'
                            onClick={handleAprovar}
                            className='botaoEscuro cursor-pointer'
                        >
                            Aprovar questionário e publicar vaga
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}