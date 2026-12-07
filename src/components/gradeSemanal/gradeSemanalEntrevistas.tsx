'use client';

import { format, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { EntrevistaEvento } from '@/@types/entrevistaTypes';
import { HORARIOS_GRADE } from '@/utils/entrevistaUtils';
import CardEventoGrade from './cardEventoGrade';

interface GradeSemanalEntrevistasProps {
    diasSemana: Date[];
    dataBase: Date;
    hoje: Date;
    entrevistas: EntrevistaEvento[];
    entrevistaAtivaId?: EntrevistaEvento['id'];
    onSelecionarDia: (dia: Date) => void;
    onSelecionarEntrevista: (evento: EntrevistaEvento) => void;
}

export default function GradeSemanalEntrevistas({
    diasSemana,
    dataBase,
    hoje,
    entrevistas,
    entrevistaAtivaId,
    onSelecionarDia,
    onSelecionarEntrevista,
}: GradeSemanalEntrevistasProps) {
    return (
        <div className='bg-white rounded-lg shadow-md overflow-hidden border border-blue-950/15'>
            <div className='grid grid-cols-[72px_repeat(5,minmax(0,1fr))] border-b-2 border-blue-950/15 bg-blue-50/40'>
                <div className='flex items-center justify-center' />
                {diasSemana.map((dia) => {
                    const ehHoje = isSameDay(dia, hoje);
                    const ehSelecionado = isSameDay(dia, dataBase);

                    return (
                        <div
                            key={dia.toISOString()}
                            onClick={() => onSelecionarDia(dia)}
                            className='flex flex-col items-center justify-center py-3 border-l border-blue-950/10 font-(family-name:--font-instrument-sans) cursor-pointer hover:bg-blue-100/40 transition-colors'
                        >
                            <span className='text-sm font-semibold uppercase tracking-wider text-blue-950'>
                                {format(dia, 'EEE', { locale: ptBR })}
                            </span>
                            <span
                                className={`flex items-center justify-center w-9 h-9 rounded-full text-lg font-bold mt-1 transition-colors ${
                                    ehHoje || ehSelecionado
                                        ? 'bg-blue-950 text-white shadow-sm'
                                        : 'text-blue-950'
                                }`}
                            >
                                {format(dia, 'dd')}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className='flex flex-col divide-y divide-blue-950/10'>
                {HORARIOS_GRADE.map((horario) => {
                    const horaLinha = horario.split(':')[0];

                    return (
                        <div
                            key={horario}
                            className='grid grid-cols-[72px_repeat(5,minmax(0,1fr))] h-[88px]'
                        >
                            <div className='flex items-start justify-center pt-2 text-xs font-semibold text-blue-950/70 font-(family-name:--font-jost) bg-blue-50/20'>
                                {horario}
                            </div>

                            {diasSemana.map((dia) => {
                                const eventosDoSlot = entrevistas.filter(
                                    (ev) =>
                                        isSameDay(ev.dataInicio, dia) &&
                                        ev.horarioInicio.split(':')[0] ===
                                            horaLinha
                                );

                                return (
                                    <div
                                        key={`${dia.toISOString()}-${horario}`}
                                        className='relative border-l border-blue-950/10 transition-colors hover:bg-blue-50/30 overflow-visible'
                                    >
                                        {eventosDoSlot.map((evento) => (
                                            <CardEventoGrade
                                                key={evento.id}
                                                evento={evento}
                                                ativo={
                                                    entrevistaAtivaId ===
                                                    evento.id
                                                }
                                                onSelecionar={
                                                    onSelecionarEntrevista
                                                }
                                            />
                                        ))}
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}