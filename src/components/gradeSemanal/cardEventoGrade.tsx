'use client';

import { Video } from 'lucide-react';
import type { EntrevistaEvento } from '@/@types/entrevistaTypes';
import { calcularEstiloDuracao } from '@/utils/entrevistaUtils';
import './gradeSemanalEntrevistas.css';

interface CardEventoGradeProps {
    evento: EntrevistaEvento;
    ativo: boolean;
    onSelecionar: (evento: EntrevistaEvento) => void;
}

function obterClasseTipoEntrevista(evento: EntrevistaEvento): string {
    const tipoBruto =
        (evento as EntrevistaEvento & { tipoNome?: string }).tipoNome ??
        evento.tipo ??
        '';

    const tipoNormalizado = String(tipoBruto)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    if (tipoNormalizado.includes('gestor')) {
        return 'eventoGestor';
    }

    // Triagem / RH / Técnica
    return 'eventoRhTecnica';
}

export default function CardEventoGrade({
    evento,
    ativo,
    onSelecionar,
}: CardEventoGradeProps) {
    const classeTipo = obterClasseTipoEntrevista(evento);

    return (
        <button
            type='button'
            style={calcularEstiloDuracao(evento.horarioInicio, evento.horarioFim)}
            onClick={() => onSelecionar(evento)}
            className={`cardEventoGrade ${classeTipo} ${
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