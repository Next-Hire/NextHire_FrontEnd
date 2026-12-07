'use client';

import './filtroEntrevista.css';
import { useState } from 'react';
import { format, startOfWeek, subWeeks, addWeeks } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from '@/components/select/select';
import CriarEntrevista from '../criarEntrevista/criarEntrevista';

interface FiltroEntrevistaProps {
    dataBase?: Date;
    setDataBase?: (data: Date) => void;
    filtroTipo?: string;
    setFiltroTipo?: (tipo: string) => void;
    tiposDisponiveis?: string[];
    onEntrevistaCriada?: () => void;
}

export default function FiltroEntrevista22({
    dataBase: dataBaseProp,
    setDataBase: setDataBaseProp,
    filtroTipo = 'todas',
    setFiltroTipo: setFiltroTipoProp,
    tiposDisponiveis = [],
    onEntrevistaCriada,
}: FiltroEntrevistaProps) {
    const [dataInterna, setDataInterna] = useState<Date>(() => new Date());
    const dataBase = dataBaseProp ?? dataInterna;
    const atualizarData = setDataBaseProp ?? setDataInterna;

    const inicioSemana = startOfWeek(dataBase, { weekStartsOn: 1 });

    return (
        <div className='topoEntrevistaCard'>
            <div className='flex flex-wrap items-center justify-between gap-4'>
                <div className='flex items-center gap-3'>
                    <h1 className='tituloEntrevista'>Entrevistas</h1>
                </div>

                {/* Passe o callback para recarregar a grade após salvar uma nova entrevista */}
                {/* <CriarEntrevista onEntrevistaCriada={onEntrevistaCriada} /> */}
            </div>

            <div className='flex flex-wrap items-center justify-between gap-4 pt-2'>
                {/* Controles Hoje / Semana Anterior / Próxima Semana + Mês Atual */}
                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-4'>
                        <button
                            type='button'
                            onClick={() => atualizarData(subWeeks(dataBase, 1))}
                            className='botaoClaro'
                            aria-label='Semana anterior'
                        >
                            <ChevronLeft className='w-5 h-5' />
                        </button>
                        <button
                            type='button'
                            onClick={() => atualizarData(new Date())}
                            className='botaoClaro'
                        >
                            Hoje
                        </button>
                        <button
                            type='button'
                            onClick={() => atualizarData(addWeeks(dataBase, 1))}
                            className='botaoClaro'
                            aria-label='Próxima semana'
                        >
                            <ChevronRight className='w-5 h-5' />
                        </button>
                    </div>

                    <h2 className='text-2xl font-bold text-blue-950 font-(family-name:--font-instrument-sans) ml-4 capitalize'>
                        {format(inicioSemana, "MMMM 'de' yyyy", {
                            locale: ptBR,
                        })}
                    </h2>
                </div>

                {/* Filtro por tipo vindo da API + legenda */}
                <div className='flex flex-wrap items-center gap-6'>
                    <div className='flex items-center gap-6'>
                        <span className='flex items-center gap-1.5 font-(family-name:--font-instrument-sans) font-semibold text-blue-950 text-base text-shadow-sm'>
                            <span className='w-3 h-3 rounded-sm bg-blue-200 border border-blue-950 inline-block' />
                            Triagem RH
                        </span>
                        <span className='flex items-center gap-1.5 font-(family-name:--font-instrument-sans) font-semibold text-blue-950 text-base text-shadow-sm'>
                            <span className='w-3 h-3 rounded-sm bg-blue-950 inline-block' />
                            Técnica / Gestor
                        </span>
                    </div>

                    <SelectRoot
                        value={filtroTipo}
                        onValueChange={(val) =>
                            setFiltroTipoProp?.(val ?? 'todas')
                        }
                    >
                        <SelectTrigger className='h-9 w-52'>
                            <SelectValue placeholder='Filtrar por etapa...' />
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectPositioner>
                                <SelectPopup>
                                    <SelectItem value='todas'>
                                        Todas as etapas
                                    </SelectItem>

                                    {tiposDisponiveis.length > 0 ? (
                                        tiposDisponiveis.map((tipo) => (
                                            <SelectItem key={tipo} value={tipo}>
                                                {tipo}
                                            </SelectItem>
                                        ))
                                    ) : (
                                        <>
                                            <SelectItem value='triagem'>
                                                Triagem RH
                                            </SelectItem>
                                            <SelectItem value='gestor'>
                                                Entrevista com Gestor
                                            </SelectItem>
                                        </>
                                    )}
                                </SelectPopup>
                            </SelectPositioner>
                        </SelectPortal>
                    </SelectRoot>
                </div>
            </div>
        </div>
    );
}