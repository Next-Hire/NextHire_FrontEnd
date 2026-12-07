'use client';

import { Video } from 'lucide-react';
import type { EntrevistaEvento } from '@/@types/entrevistaTypes';
import { calcularEstiloDuracao, ESTILO_TIPO } from '@/utils/entrevistaUtils';

interface CardEventoGradeProps {
    evento: EntrevistaEvento;
    ativo: boolean;
    onSelecionar: (evento: EntrevistaEvento) => void;
}

export default function CardEventoGrade({
    evento,
    ativo,
    onSelecionar,
}: CardEventoGradeProps) {
    const classeTipo =
        ESTILO_TIPO[evento.tipo]?.classe ??
        'bg-blue-950 text-blue-100 border-l-4 border-blue-100';

    return (
        <button
            type='button'
            style={calcularEstiloDuracao(evento.horarioInicio, evento.horarioFim)}
            onClick={() => onSelecionar(evento)}
            className={`absolute left-1.5 right-1.5 z-10 flex flex-col justify-start overflow-hidden rounded-md p-2 text-left cursor-pointer shadow-md transition-transform font-(family-name:--font-jost) ${classeTipo} ${
                ativo ? 'ring-2 ring-blue-950 ring-offset-1 z-20' : ''
            }`}
        >
            <div className='flex items-center justify-between gap-1'>
                <span className='text-xs font-semibold'>
                    {evento.horarioInicio} - {evento.horarioFim}
                </span>
                <Video className='w-3.5 h-3.5 shrink-0 opacity-85' />
            </div>
            <p className='font-semibold text-sm leading-tight truncate mt-0.5'>
                {evento.candidatoPrincipal}
            </p>
            <p className='text-sm opacity-85 truncate'>{evento.titulo}</p>
        </button>
    );
}