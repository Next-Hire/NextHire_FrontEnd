'use client';

import { X } from 'lucide-react';
import { CandidatoDetalhesModal, obterInicial } from '@/@types/typesModalDetalhesCandidato';

interface CabecalhoModalCandidatoProps {
    candidato: CandidatoDetalhesModal;
    onClose: () => void;
}

export default function CabecalhoModalCandidato({
    candidato,
    onClose,
}: CabecalhoModalCandidatoProps) {
    const temIdade = candidato.idade !== undefined && candidato.idade !== null;

    return (
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-blue-950/15">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-100 text-blue-950 text-xl sm:text-2xl font-semibold font-(family-name:--font-instrument-sans) shrink-0">
                    {obterInicial(candidato.nome)}
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                    <h2
                        id="titulo-modal-candidato"
                        className="text-xl sm:text-2xl font-bold font-(family-name:--font-instrument-sans) text-blue-950"
                    >
                        {candidato.nome}
                    </h2>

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
                        {temIdade && <span>{candidato.idade} anos</span>}
                        {temIdade && candidato.localidade && <span>|</span>}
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
    );
}