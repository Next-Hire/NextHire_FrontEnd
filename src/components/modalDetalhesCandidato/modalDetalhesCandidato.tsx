'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ModalDetalhesCandidatoProps } from '@/@types/typesModalDetalhesCandidato';
import { QUESTIONARIOS_MOCK } from './mocks';
import CabecalhoModalCandidato from './cabecalhoModalCandidato';
import AbaQuestionario from './abaQuestionario';
import AbaSobreCandidato from './abaSobreCandidato';

export * from '@/@types/typesModalDetalhesCandidato';

export default function ModalDetalhesCandidato({
    aberto,
    onClose,
    candidato,
}: ModalDetalhesCandidatoProps) {
    const [abaAtiva, setAbaAtiva] = useState<'questionario' | 'sobre'>('questionario');

    useEffect(() => {
        if (!aberto) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [aberto, onClose]);

    if (!aberto || !candidato || typeof document === 'undefined') return null;

    const blocos = candidato.questionarios?.length
        ? candidato.questionarios
        : QUESTIONARIOS_MOCK;

    const classeAba = (ativa: boolean) =>
        `px-4 py-2 rounded-lg text-sm font-semibold font-(family-name:--font-instrument-sans) transition-colors cursor-pointer ${
            ativa
                ? 'bg-blue-950 text-white'
                : 'bg-white text-blue-950 border border-blue-950/30 hover:bg-blue-50/50'
        }`;

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal-candidato"
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/35 backdrop-blur-md p-3 sm:p-5 overflow-y-auto"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-blue-950/15 p-4 sm:p-6 flex flex-col gap-5 text-blue-950"
            >
                <CabecalhoModalCandidato candidato={candidato} onClose={onClose} />

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setAbaAtiva('sobre')}
                        className={classeAba(abaAtiva === 'sobre')}
                    >
                        Sobre o candidato
                    </button>
                    <button
                        type="button"
                        onClick={() => setAbaAtiva('questionario')}
                        className={classeAba(abaAtiva === 'questionario')}
                    >
                        Questionário
                    </button>
                </div>

                {abaAtiva === 'questionario' ? (
                    <AbaQuestionario blocos={blocos} />
                ) : (
                    <AbaSobreCandidato candidato={candidato} />
                )}
            </div>
        </div>,
        document.body
    );
}