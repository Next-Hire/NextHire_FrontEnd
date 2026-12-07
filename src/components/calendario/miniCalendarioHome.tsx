'use client';

import { useMemo, useState } from 'react';
import { format, isSameDay, isValid, parseISO, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar, CalendarDayButton } from '@/components/calendario/calendar';
import type { Entrevista } from '@/@types/Home';

interface MiniCalendarioHomeProps {
    entrevistas: Entrevista[];
    loading?: boolean;
}

// A API retorna DateTime com sufixo Z, mas o projeto trata esses horários
// como horário local de relógio. Remover o Z evita deslocar o dia no Brasil.
function paraDataLocal(valor: string | null): Date | null {
    if (!valor) return null;

    const data = parseISO(valor.replace(/Z$/, ''));
    return isValid(data) ? data : null;
}

export default function MiniCalendarioHome({ entrevistas, loading = false }: MiniCalendarioHomeProps) {
    const hoje = useMemo(() => startOfDay(new Date()), []);
    const [diaSelecionado, setDiaSelecionado] = useState<Date | undefined>(hoje);

    const datasComEntrevista = useMemo(() => {
        const datas = entrevistas
            .map((entrevista) => paraDataLocal(entrevista.dataInicio))
            .filter((data): data is Date => data !== null)
            .map((data) => startOfDay(data));

        // Evita repetir o mesmo dia quando houver mais de uma entrevista.
        const unicas = new Map<string, Date>();
        datas.forEach((data) => {
            const chave = `${data.getFullYear()}-${data.getMonth()}-${data.getDate()}`;
            unicas.set(chave, data);
        });

        return Array.from(unicas.values());
    }, [entrevistas]);

    const entrevistasDoDia = useMemo(() => {
        if (!diaSelecionado) return [];

        return entrevistas
            .map((entrevista) => ({
                entrevista,
                data: paraDataLocal(entrevista.dataInicio),
            }))
            .filter((item) => item.data !== null && isSameDay(item.data, diaSelecionado))
            .sort((a, b) => a.data!.getTime() - b.data!.getTime());
    }, [entrevistas, diaSelecionado]);

    return (
        <div className='flex flex-col items-center justify-between w-full h-full py-4 px-6'>
            <Calendar
                mode='single'
                selected={diaSelecionado}
                onSelect={setDiaSelecionado}
                locale={ptBR}
                modifiers={{ comEntrevista: datasComEntrevista }}
                className='w-full font-(family-name:--font-jost) text-blue-950 [--cell-size:--spacing(10)] bg-transparent'
                classNames={{
                    root: 'w-full',
                    months: 'w-full relative',
                    month: 'w-full flex flex-col gap-4',
                    month_caption: 'flex justify-center items-center w-full h-10',
                    caption_label: 'text-xl font-medium text-blue-950 capitalize',
                    nav: 'flex items-center justify-between w-full h-10 absolute top-0 left-0 pointer-events-none',
                    button_previous: 'pointer-events-auto absolute left-[35%] h-10 w-10 flex items-center justify-center rounded-lg hover:bg-slate-100 [&_svg]:size-6 cursor-pointer',
                    button_next: 'pointer-events-auto absolute right-[35%] h-10 w-10 flex items-center justify-center rounded-lg hover:bg-slate-100 [&_svg]:size-6 cursor-pointer',
                    month_grid: 'w-full border-collapse',
                    weekdays: 'flex w-full',
                    weekday: 'flex-1 text-center font-normal text-sm text-slate-500',
                    week: 'flex w-full mt-2',
                    day: 'flex-1 h-12 p-0 text-center',
                }}
                components={{
                    DayButton: ({ children, modifiers, className, ...props }) => {
                        const temEntrevista = modifiers.comEntrevista;

                        return (
                            <CalendarDayButton
                                modifiers={modifiers}
                                className={`relative aspect-auto h-10 w-full ${temEntrevista
                                    ? 'text-blue-950 font-semibold'
                                    : 'text-slate-400 font-normal'
                                } ${className ?? ''}`}
                                {...props}
                            >
                                {children}
                                {temEntrevista && (
                                    <span
                                        className='absolute top-2.5 right-12 w-2 h-2 rounded-full bg-green-500'
                                        aria-label='Entrevista marcada'
                                    />
                                )}
                            </CalendarDayButton>
                        );
                    },
                }}
            />

            <div className='w-full border-t border-blue-950/10 pt-3 mt-2'>
                <p className='text-sm font-semibold text-blue-950 mb-2'>
                    Entrevistas em {diaSelecionado ? format(diaSelecionado, 'dd/MM/yyyy') : 'data selecionada'}
                </p>
                {loading ? (
                    <p className='text-xs text-slate-500'>Carregando entrevistas...</p>
                ) : entrevistasDoDia.length === 0 ? (
                    <p className='text-xs text-slate-500'>Nenhuma entrevista marcada para este dia.</p>
                ) : (
                    <div className='flex flex-col gap-2 max-h-28 overflow-y-auto'>
                        {entrevistasDoDia.map(({ entrevista, data }) => (
                            <div key={entrevista.entrevistaId} className='flex items-start gap-3 text-xs text-blue-950'>
                                <span className='font-semibold shrink-0'>{format(data!, 'HH:mm')}</span>
                                <span className='min-w-0'>
                                    <span className='font-medium'>{entrevista.tituloEntrevista}</span>
                                    <span className='block text-slate-500'>
                                        {(entrevista.listaCandidatos ?? []).length} candidato(s)
                                    </span>
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className='flex items-center justify-center gap-6 pt-2 border-t border-blue-950/10 w-full text-sm font-(family-name:--font-jost)'>
                <div className='flex items-center gap-2 text-blue-950 font-medium'>
                    <span className='w-2.5 h-2.5 rounded-full bg-green-500 shrink-0' />
                    <span>Dia com entrevista</span>
                </div>
                <div className='flex items-center gap-2 text-slate-400 font-medium'>
                    <span className='w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0' />
                    <span>Sem entrevistas</span>
                </div>
            </div>
        </div>
    );
}
