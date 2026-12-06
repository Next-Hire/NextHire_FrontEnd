'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { ClipboardList, Clock, HelpCircle, X } from 'lucide-react';
import './redirecionamento.css';
import { useRouter } from "next/navigation";

const emptySubscribe = () => () => { };

export default function RedirecionamentoQuestionario() {
    const [aberto, setAberto] = useState(false);
    const isClient = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const router = useRouter();

    const irParaQuestionario = () => {
        setAberto(false);
        router.push("/questionario");
    };

    useEffect(() => {
        if (!aberto) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setAberto(false);
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [aberto]);

    const modal = (
        <div
            role='dialog'
            aria-modal='true'
            aria-labelledby='titulo-modal-questionario'
            className={`sobreposicaoModal ${aberto
                ? 'opacity-100 visible pointer-events-auto'
                : 'opacity-0 invisible pointer-events-none'
                }`}
            onClick={() => setAberto(false)}
            aria-hidden={!aberto}
        >
            <div
                className={`conteudoModal ${aberto
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-95 translate-y-4'
                    }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Cabeçalho do Modal */}
                <div className='flex items-start justify-between gap-3'>
                    <div className='flex items-center'>

                        <h3 id='titulo-modal-questionario' className='tituloModal'>
                            Questionário Comportamental
                        </h3>
                    </div>
                    <button
                        type='button'
                        onClick={() => setAberto(false)}
                        aria-label='Fechar modal'
                        className='p-1.5 rounded-lg text-blue-950/70 hover:text-blue-950 hover:bg-blue-50 transition-colors cursor-pointer shrink-0'
                    >
                        <X className='w-5 h-5' />
                    </button>
                </div>

                {/* Conteúdo */}
                <div className='flex flex-col gap-4'>
                    <p className='text-blue-950/90 font-(family-name:--font-jost) font-medium text-sm sm:text-base leading-relaxed'>
                        Para se candidatar, você precisará responder a um questionário comportamental que possui 20 perguntas e levará cerca de 12 minutos.
                    </p>

                    <div className='flex flex-wrap gap-2'>
                        <span className='badgeInfoModal'>
                            <HelpCircle className='w-4 h-4 text-[#0A39B8]' />
                            20 perguntas
                        </span>
                        <span className='badgeInfoModal'>
                            <Clock className='w-4 h-4 text-[#0A39B8]' />
                            Cerca de 12 minutos
                        </span>
                    </div>
                </div>

                {/* Rodapé com botões de ação */}
                <div className='flex flex-col gap-3 pt-4 border-t border-blue-950/15'>
                    <button
                        type='button'
                        onClick={irParaQuestionario}
                        className='botaoEscuro w-full! h-11! text-sm sm:text-base cursor-pointer'
                    >
                        Responder questionário
                    </button>
                    <button
                        type='button'
                        onClick={() => setAberto(false)}
                        className='botaoClaro w-full! h-11! text-sm sm:text-base cursor-pointer'
                    >
                        Salvar vaga e responder depois
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className='w-full sm:w-auto'>
            <button
                type='button'
                className='botaoClaro w-full! sm:w-auto! cursor-pointer flex items-center justify-center gap-2'
                onClick={() => setAberto(true)}
            >
                Candidatar-se
            </button>

            {isClient && createPortal(modal, document.body)}
        </div>
    );
}
