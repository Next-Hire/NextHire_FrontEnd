'use client';

import { useEffect, useMemo, useState } from 'react';
import { addDays, isSameDay, startOfWeek } from 'date-fns';
import Header from '@/components/header/header';
import FiltroEntrevista from '@/components/filtroEntrevistaV2/filtroEntrevista';
import MiniCalendarioEntrevista from '@/components/miniCalendario/miniCalendarioEntrevista';
import DetalhesSalaMeet from '@/components/detalhesSalaMeet/detalhesSalaMeet';
import GradeSemanalEntrevistas from '@/components/gradeSemanal/gradeSemanalEntrevistas';
import { useEntrevistas } from '@/hooks/useEntrevistaService';

export default function EntrevistaPage() {
    const hoje = useMemo(() => new Date(), []);
    const [filtroTipo, setFiltroTipo] = useState<string>('todas');

    const {
        entrevistas,
        dataBase,
        setDataBase,
        diasSemana,
        entrevistaSelecionada,
        setEntrevistaSelecionada,
        irParaHoje,
        semanaAnterior,
        proximaSemana,
    } = useEntrevistas();

    useEffect(() => {
        if (entrevistas.length === 0) return;

        const semanaAtualInicio = startOfWeek(hoje, { weekStartsOn: 1 });
        const temNaSemanaAtual = entrevistas.some((ev) =>
            Array.from({ length: 5 }, (_, i) =>
                addDays(semanaAtualInicio, i)
            ).some((dia) => isSameDay(ev.dataInicio, dia))
        );

        if (!temNaSemanaAtual) {
            setDataBase(entrevistas[0].dataInicio);
        }
    }, [entrevistas, hoje, setDataBase]);

    const datasComEntrevista = useMemo(
        () => entrevistas.map((ev) => ev.dataInicio),
        [entrevistas]
    );

    const entrevistasFiltradas = useMemo(
        () =>
            entrevistas.filter((ev) =>
                filtroTipo === 'todas' || !filtroTipo
                    ? true
                    : ev.tipo === filtroTipo
            ),
        [entrevistas, filtroTipo]
    );

    const entrevistaAtiva =
        entrevistaSelecionada ?? entrevistasFiltradas[0] ?? null;

    return (
        <main className='min-h-screen pb-12'>
            <Header />
            <section className='flex flex-col items-center justify-center py-8 gap-6'>
                <FiltroEntrevista
                    dataBase={dataBase}
                    onSemanaAnterior={semanaAnterior}
                    onIrParaHoje={irParaHoje}
                    onProximaSemana={proximaSemana}
                    filtroTipo={filtroTipo}
                    onChangeFiltroTipo={setFiltroTipo}
                />

                <div className='grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 w-4/5 items-start'>
                    <aside className='flex flex-col gap-6'>
                        <MiniCalendarioEntrevista
                            dataBase={dataBase}
                            onSelectData={setDataBase}
                            datasComEntrevista={datasComEntrevista}
                        />
                        <DetalhesSalaMeet entrevista={entrevistaAtiva} />
                    </aside>

                    <GradeSemanalEntrevistas
                        diasSemana={diasSemana}
                        dataBase={dataBase}
                        hoje={hoje}
                        entrevistas={entrevistasFiltradas}
                        entrevistaAtivaId={entrevistaAtiva?.id}
                        onSelecionarDia={setDataBase}
                        onSelecionarEntrevista={setEntrevistaSelecionada}
                    />
                </div>
            </section>
        </main>
    );
}