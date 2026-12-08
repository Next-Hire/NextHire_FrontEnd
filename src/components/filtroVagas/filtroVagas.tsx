'use client'; // Necessário pois o seletor de calendário usa estado (useState) e interações de clique

import { useState } from 'react';
import Header from '@/components/header/header';

// --- Bibliotecas de calendário e data ---
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { type DateRange } from 'react-day-picker';
import { CalendarIcon, Search } from 'lucide-react';

// --- Componentes do calendário e popover do projeto ---
import { Calendar } from '@/components/calendario/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/calendario/popover';

// --- Select customizado com estilo alinhado ao restante do layout ---
import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from '@/components/select/select';
import './filtro.module.css';
import { nivelPrioridadeEnum } from '@/@types/nivelPrioridadeEnum';
import { useArea } from '@/hooks/useArea';

interface filtroVagasProps {
    numeroVagas: number,
    totalCandidatos: number,
    totalVagas: number,
    termo: string,
    aoDigitar: (novoTermo: string) => void,
    areaId: number,
    aoMudarArea: (novoSetor: number) => void,
    prioridade: string,
    aoMudarPrioridade: (novaPrioridade: string) => void
};

export default function FiltroVagas(props: filtroVagasProps) {
    const {
        areas
    } = useArea();

    const areaSelecionada = areas.find(
        (area) => area.areaOcupacaoId.toString() === props.areaId?.toString()
    );

    return (
        <main className='mainFiltroVaga flex gap-6'>
            <div className='flex items-center content-center self-center justify-between w-[94%]'>
                <h1 className='tituloFiltroVaga'>Vagas em andamento</h1>
                <button className='botaoEscuro' onClick={() => window.location.href = '/formulario-vaga'}>+ Abrir nova vaga</button>
            </div>
            <div className='flex self-center gap-10 w-[94%]'>
                <div className='relative'>
                    <Search className='absolute inset-y-0 left-3 my-auto h-4 w-4' />
                    <input
                        type="text"
                        placeholder='Pesquisar por vaga, candidato...'
                        className='inputFiltroVaga'
                        value={props.termo}
                        onChange={(e) => props.aoDigitar(e.target.value)} />
                </div>
                <div className='flex flex-col'>
                    <SelectRoot
                        value={props.areaId ? String(props.areaId) : null}
                        onValueChange={(valor) => props.aoMudarArea(valor ? Number(valor) : 0)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder='Area de ocupacao'>
                                {/* Exibe o nome da área se encontrada, senão cai no placeholder */}
                                {areaSelecionada ? `${areaSelecionada.nome} - ${areaSelecionada.vagasPorArea}` : undefined}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectPortal>
                            <SelectPositioner>
                                <SelectPopup>
                                    <SelectItem value="Todas">Todas</SelectItem>
                                    {areas.filter((area) => area.vagasPorArea > 0).map((area) => (
                                        <SelectItem key={area.areaOcupacaoId} value={area.areaOcupacaoId}>{area.nome} - {area.vagasPorArea}</SelectItem>
                                    ))}
                                </SelectPopup>
                            </SelectPositioner>
                        </SelectPortal>
                    </SelectRoot>
                </div>
                <div className='flex flex-col'>
                    <SelectRoot
                        value={props.prioridade}
                        onValueChange={(valor) => props.aoMudarPrioridade(valor ?? "")}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder='Nivel de prioridade' />
                        </SelectTrigger>

                        <SelectPortal>
                            <SelectPositioner>
                                <SelectPopup>
                                    <SelectItem value="Todos">Todos</SelectItem>
                                    {nivelPrioridadeEnum.map((prioridade) => (
                                        <SelectItem key={prioridade[2]} value={prioridade[0]}>{prioridade[1]}</SelectItem>
                                    ))}
                                </SelectPopup>
                            </SelectPositioner>
                        </SelectPortal>
                    </SelectRoot>
                </div>
            </div>
            <div className='flex pl-10 self-start gap-20'>
                <p className='txtFiltroVaga'>Candidatos: {props.totalCandidatos} </p>
                <p className='txtFiltroVaga'>Questionários enviados: {props.totalCandidatos}</p>
                <p className='txtFiltroVaga'>Vagas: {props.numeroVagas}</p>
            </div>
        </main>
    );
}