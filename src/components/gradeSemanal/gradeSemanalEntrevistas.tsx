'use client';

import { format, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { EntrevistaEvento } from '@/@types/entrevistaTypes';
import { HORARIOS_GRADE } from '@/utils/entrevistaUtils';
import CardEventoGrade from './cardEventoGrade';
import './gradeSemanalEntrevistas.css';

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
        <div className='gradeSemanaCard'>
            {/* Cabeçalho dos dias da semana */}
            <div className='cabecalhoGradeSemana'>
                <div className='flex items-center justify-center' />
                {diasSemana.map((dia) => {
                    const ehHoje = isSameDay(dia, hoje);
                    const ehSelecionado = isSameDay(dia, dataBase);

                    return (
                        <div
                            key={dia.toISOString()}
                            onClick={() => onSelecionarDia(dia)}
                            className='celulaDiaCabecalho cursor-pointer hover:bg-blue-100/40 transition-colors'
                        >
                            <span className='text-sm font-semibold uppercase tracking-wider text-blue-950'>
                                {format(dia, 'EEE', { locale: ptBR })}
                            </span>
                            <span
                                className={`numeroDiaCabecalho ${
                                    ehHoje || ehSelecionado
                                        ? 'numeroDiaAtivo'
                                        : ''
                                }`}
                            >
                                {format(dia, 'dd')}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Linhas de horários (08:00 às 17:00) */}
            <div className='corpoGradeHorarios'>
                {HORARIOS_GRADE.map((horario) => {
                    const horaLinha = horario.split(':')[0];

                    return (
                        <div key={horario} className='linhaHorario'>
                            <div className='colunaHoraLabel'>{horario}</div>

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
                                        className='celulaSlotHorario'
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