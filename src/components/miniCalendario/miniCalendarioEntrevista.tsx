'use client';

import { ptBR } from 'date-fns/locale';
import { Calendar, CalendarDayButton } from '@/components/calendario/calendar';


interface MiniCalendarioEntrevistaProps {
    dataBase: Date;
    onSelectData: (data: Date) => void;
    datasComEntrevista: Date[];
}

export default function MiniCalendarioEntrevista({
    dataBase,
    onSelectData,
    datasComEntrevista,
}: MiniCalendarioEntrevistaProps) {


    
    return (
        <div className='bg-white rounded-lg p-5 shadow-md flex flex-col gap-4 items-center'>
            <Calendar
                mode='single'
                month={dataBase}
                onMonthChange={onSelectData}
                selected={dataBase}
                onSelect={(novaData) => novaData && onSelectData(novaData)}
                locale={ptBR}
                modifiers={{
                    comEntrevista: datasComEntrevista,
                }}
                className='w-full font-(family-name:--font-jost) text-blue-950 [--cell-size:--spacing(8)] bg-transparent'
                classNames={{
                    root: 'w-full',
                    day: 'flex-1 h-9 aspect-auto',
                }}
                components={{
                    DayButton: ({ children, modifiers, className, ...props }) => {
                        const temEntrevista = modifiers.comEntrevista;
                        return (
                            <CalendarDayButton
                                modifiers={modifiers}
                                className={`relative aspect-auto h-9 w-full ${
                                    temEntrevista
                                        ? 'text-blue-950 font-semibold'
                                        : 'text-slate-400 font-normal'
                                } ${className ?? ''}`}
                                {...props}
                            >
                                {children}
                                {temEntrevista && (
                                    <span className='absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-green-500' />
                                )}
                            </CalendarDayButton>
                        );
                    },
                }}
            />
        </div>
    );
}