'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { BlocoQuestionario } from '@/@types/typesModalDetalhesCandidato';

interface AbaQuestionarioProps {
    blocos: BlocoQuestionario[];
}

export default function AbaQuestionario({ blocos }: AbaQuestionarioProps) {
    const [blocoSelecionadoId, setBlocoSelecionadoId] = useState<string>(
        blocos[0]?.id ?? 'tecnico'
    );

    const blocoAtual =
        blocos.find((bloco) => bloco.id === blocoSelecionadoId) ?? blocos[0];

    if (!blocoAtual) {
        return (
            <div className="border border-blue-950/20 rounded-xl p-6 bg-white">
                <p className="text-sm text-blue-950/70 font-(family-name:--font-jost)">
                    Este candidato ainda não respondeu ao questionário desta vaga.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-4 items-start">
            <aside className="border border-blue-950/20 rounded-xl p-2 flex flex-col gap-1.5 bg-white">
                {blocos.map((bloco) => {
                    const ativo = bloco.id === blocoAtual.id;

                    return (
                        <button
                            key={bloco.id}
                            type="button"
                            onClick={() => setBlocoSelecionadoId(bloco.id)}
                            className={`w-full flex items-center justify-between gap-2 text-left p-3 rounded-lg transition-colors cursor-pointer ${
                                ativo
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
                            <div className="flex items-start gap-3 min-w-0">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-950 text-xs font-bold font-(family-name:--font-instrument-sans) shrink-0 mt-0.5">
                                    {index + 1}
                                </span>
                                <p className="text-sm sm:text-base font-semibold font-(family-name:--font-instrument-sans) text-blue-950">
                                    {questao.enunciado}
                                </p>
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
    );
}