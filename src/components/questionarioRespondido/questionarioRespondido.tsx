'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Clock, HelpCircle, X } from 'lucide-react';
import './questionarioRespondido.css';
import { useRouter } from "next/navigation";

const emptySubscribe = () => () => { };

export default function QuestionarioRespondido() {
    const [aberto, setAberto] = useState(false);
    const isClient = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    useEffect(() => {
        if (!aberto) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setAberto(false);
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [aberto]);

    const router = useRouter();

    const irParaVagas = () => {
        setAberto(false);
        router.push("/minhas-vagas");
    };

    const irParaInicio = () => {
        setAberto(false);
        router.push("/candidato");
    };
    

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

                        <h3 className='tituloModal text-center'>
                            Parabéns você se candidatou para a vaga!
                        </h3>
                    </div>

                </div>

                {/* Conteúdo */}
                <div className='flex flex-col gap-4'>
                    <p className='text-center text-blue-950/90 font-(family-name:--font-jost) font-medium text-sm sm:text-base leading-relaxed'>
                        Agradecemos a candidatura e retornaremos assim que possível                    </p>
                </div>

                {/* Rodapé com botões de ação */}
                <div className='flex flex-col gap-3 pt-4 border-t border-blue-950/15'>
                    <button
                        type='button'
                        onClick={irParaVagas}
                        className='botaoEscuro w-full! h-11! text-sm sm:text-base cursor-pointer'
                    >
                        Visualizar minhas vagas
                    </button>
                    <button
                        type='button'
                        onClick={irParaInicio}
                        className='botaoClaro w-full! h-11! text-sm sm:text-base cursor-pointer'
                    >
                        Ir para o início
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className='w-full sm:w-auto'>
            <button
                type='button'
                className='botaoEscuro w-full cursor-pointer flex items-center justify-center gap-2'
                onClick={() => setAberto(true)}
            >
                Finalizar questionário
            </button>

            {isClient && createPortal(modal, document.body)}
        </div>
    );
}
