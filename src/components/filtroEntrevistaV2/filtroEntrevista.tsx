'use client';

import { useEffect } from 'react';
import { format, startOfWeek } from 'date-fns';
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
import { useTipoEntrevistaService } from '@/hooks/useTipoEntrevista';

interface FiltroEntrevistaProps {
    dataBase: Date;
    onSemanaAnterior: () => void;
    onIrParaHoje: () => void;
    onProximaSemana: () => void;
    filtroTipo: string;
    onChangeFiltroTipo: (tipo: string) => void;
}

export default function FiltroEntrevista({
    dataBase,
    onSemanaAnterior,
    onIrParaHoje,
    onProximaSemana,
    filtroTipo,
    onChangeFiltroTipo,
}: FiltroEntrevistaProps) {
    const inicioSemana = startOfWeek(dataBase, { weekStartsOn: 1 });
    const { tipoEntrevista, listagemTiposEntrevistas } =
        useTipoEntrevistaService();

    useEffect(() => {
        listagemTiposEntrevistas();
    }, []);

    // Encontra o rótulo para exibir no botão do Select
    const labelSelecionado =
        filtroTipo === 'todas'
            ? 'Todas as etapas'
            : tipoEntrevista.find(
                  (tipo) => tipo.nome === filtroTipo
              )?.nome ?? 'Todas as etapas';

    return (
        <div className='flex flex-col justify-between bg-white rounded-lg w-4/5 p-6 shadow-md gap-5'>
            <div className='flex flex-wrap items-center justify-between gap-4'>
                <div className='flex items-center gap-3'>
                    <h1 className='text-4xl font-bold text-blue-950 font-(family-name:--font-instrument-sans) text-shadow-sm'>
                        Entrevistas
                    </h1>
                </div>

                <CriarEntrevista />
            </div>

            <div className='flex flex-wrap items-center justify-between gap-4 pt-2'>
                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-4'>
                        <button
                            type='button'
                            onClick={onSemanaAnterior}
                            className='botaoClaro'
                            aria-label='Semana anterior'
                        >
                            <ChevronLeft className='w-5 h-5' />
                        </button>
                        <button
                            type='button'
                            onClick={onIrParaHoje}
                            className='botaoClaro'
                        >
                            Hoje
                        </button>
                        <button
                            type='button'
                            onClick={onProximaSemana}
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

                <div className='flex flex-wrap items-center gap-6'>
                    <div className='flex items-center gap-6'>
                        <span className='flex items-center gap-1.5 font-(family-name:--font-instrument-sans) font-semibold text-blue-950 text-base text-shadow-sm'>
                            <span className='w-3 h-3 rounded-sm bg-blue-200 border border-blue-950 inline-block' />
                            Triagem RH / Técnica
                        </span>
                        <span className='flex items-center gap-1.5 font-(family-name:--font-instrument-sans) font-semibold text-blue-950 text-base text-shadow-sm'>
                            <span className='w-3 h-3 rounded-sm bg-blue-950 inline-block' />
                            Gestor
                        </span>
                    </div>

                    <SelectRoot
                        value={filtroTipo}
                        onValueChange={(val) =>
                            onChangeFiltroTipo(val ?? 'todas')
                        }
                    >
                        <SelectTrigger className='h-9 w-52'>
                            <SelectValue placeholder='Filtrar por etapa...'>
                                {labelSelecionado}
                            </SelectValue>
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectPositioner>
                                <SelectPopup>
                                    <SelectItem value='todas'>
                                        Todas as etapas
                                    </SelectItem>

                                    {tipoEntrevista.map((tipo) => (
                                        <SelectItem
                                            key={tipo.tipoEntrevistaId}
                                            value={tipo.nome}
                                        >
                                            {tipo.nome}
                                        </SelectItem>
                                    ))}
                                </SelectPopup>
                            </SelectPositioner>
                        </SelectPortal>
                    </SelectRoot>
                </div>
            </div>
        </div>
    );
}