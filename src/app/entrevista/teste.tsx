'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from '@/components/header/header';
import FiltroEntrevista22 from '@/components/filtroEntrevista/filtroTeste';
import './entrevista.css';
import {
    addDays,
    format,
    isSameDay,
    startOfWeek,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
    Clock,
    Copy,
    Check,
    User,
    Video,
    Briefcase,
} from 'lucide-react';
import { Calendar, CalendarDayButton } from '@/components/calendario/calendar';
import {
    EntrevistaEvento,
    TipoEntrevistaVisual,
    listarEntrevistas,
} from '@/service/entrevistaService';
import axios from 'axios';

const HORARIOS_GRADE = [
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
];

function paraMinutos(horario: string): number {
    const [horas, minutos] = horario.split(':').map(Number);
    return horas * 60 + (minutos || 0);
}

function calcularEstiloDuracao(horarioInicio: string, horarioFim: string) {
    const inicioMin = paraMinutos(horarioInicio);
    const fimMin = paraMinutos(horarioFim);
    const duracaoMin = Math.max(30, fimMin - inicioMin);
    const offsetMinutosNaHora = inicioMin % 60;

    const topPercent = (offsetMinutosNaHora / 60) * 100;
    const heightPercent = (duracaoMin / 60) * 100;

    return {
        top: `calc(${topPercent}% + 2px)`,
        height: `calc(${heightPercent}% - 4px)`,
    };
}

const ESTILO_TIPO: Record<
    TipoEntrevistaVisual,
    { classe: string; badgeCor: string }
> = {
    gestor: {
        classe: 'eventoGestor',
        badgeCor: 'bg-blue-950 text-white',
    },
    triagem: {
        classe: 'eventoTriagem',
        badgeCor: 'bg-blue-100 text-blue-950',
    },
};

export default function EntrevistaPage() {
    const hoje = useMemo(() => new Date(), []);
    const [dataBase, setDataBase] = useState<Date>(hoje);
    const [filtroTipo, setFiltroTipo] = useState<string>('todas');

    const [entrevistas, setEntrevistas] = useState<EntrevistaEvento[]>([]);
    const [entrevistaSelecionada, setEntrevistaSelecionada] =
        useState<EntrevistaEvento | null>(null);
    const [carregando, setCarregando] = useState<boolean>(true);
    const [erro, setErro] = useState<string | null>(null);
    const [copiado, setCopiado] = useState(false);
//     const tiposDisponiveis = useMemo(
//     () => Array.from(new Set(entrevistas.map((e) => e.nomeTipoEntrevista))),
//     [entrevistas]
// );
    // useEffect(() => {
    // let ativo = true;

const carregarDados = useCallback(async () => {
    try {
        setCarregando(true);
        setErro(null);

        const lista = await listarEntrevistas();
        setEntrevistas(lista);

        setEntrevistaSelecionada((atual) =>
            atual
                ? lista.find((item) => item.id === atual.id) ?? lista[0] ?? null
                : lista[0] ?? null
        );
    } catch (err) {
        if (axios.isAxiosError(err)) {
            const mensagemApi =
                typeof err.response?.data === 'string'
                    ? err.response.data
                    : err.message;
            setErro(mensagemApi || 'Não foi possível carregar as entrevistas.');
        } else {
            setErro('Não foi possível carregar as entrevistas.');
        }
    } finally {
        setCarregando(false);
    }
}, []);

useEffect(() => {
    carregarDados();
}, [carregarDados]);

const tiposDisponiveis = useMemo(
    () =>
        Array.from(
            new Set(
                entrevistas
                    .map((ev) => ev.nomeTipoEntrevista)
                    .filter(Boolean)
            )
        ),
    [entrevistas]
);

    const inicioSemana = startOfWeek(dataBase, { weekStartsOn: 1 });

    const diasSemana = Array.from({ length: 5 }, (_, index) =>
        addDays(inicioSemana, index)
    );

    // Filtra compatível tanto com 'triagem'/'gestor' quanto com o nome exato do tipo (ex.: 'Técnica')
    const entrevistasFiltradas = useMemo(() => {
        return entrevistas.filter((ev) => {
            if (filtroTipo === 'todas' || !filtroTipo) return true;
            return (
                ev.tipoVisual === filtroTipo ||
                ev.nomeTipoEntrevista.toLowerCase() === filtroTipo.toLowerCase()
            );
        });
    }, [entrevistas, filtroTipo]);

    // Destaca no mini calendário apenas as datas reais que possuem entrevistas
    const datasComEntrevista = useMemo(
        () => entrevistasFiltradas.map((ev) => ev.dataInicio),
        [entrevistasFiltradas]
    );

    const copiarLinkMeet = (link: string) => {
        if (!link) return;
        navigator.clipboard?.writeText(link);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    };

    const abrirChamada = (link: string) => {
        if (!link) return;
        window.open(link, '_blank', 'noopener,noreferrer');
    };

    return (
        <main className='mainEntrevista'>
            <Header />
            <section className='sectionEntrevista'>
<FiltroEntrevista22
    dataBase={dataBase}
    setDataBase={setDataBase}
    filtroTipo={filtroTipo}
    setFiltroTipo={setFiltroTipo}
    tiposDisponiveis={tiposDisponiveis}
    onEntrevistaCriada={carregarDados}
/>

                {erro && (
                    <div className='mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
                        {erro}
                    </div>
                )}

                <div className='layoutCalendarioMeet'>
                    {/* Coluna Lateral Esquerda */}
                    <aside className='painelLateralMeet'>
                        <div className='cardLateralMeet items-center'>
                            <Calendar
                                mode='single'
                                selected={dataBase}
                                onSelect={(novaData) =>
                                    novaData && setDataBase(novaData)
                                }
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
                                    DayButton: ({
                                        children,
                                        modifiers,
                                        className,
                                        ...props
                                    }) => {
                                        const temEntrevista =
                                            modifiers.comEntrevista;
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

                        {/* Painel de Detalhes da Sala */}
                        {entrevistaSelecionada && (
                            <div className='cardLateralMeet border-t-4 border-blue-950'>
                                <div className='flex items-start justify-between gap-2'>
                                    <div>
                                        <h3 className='text-xl font-bold text-blue-950 font-(family-name:--font-instrument-sans) leading-tight'>
                                            {entrevistaSelecionada.candidatoResumo}
                                        </h3>
                                        <p className='text-base text-blue-950/70 font-(family-name:--font-jost) font-medium'>
                                            {entrevistaSelecionada.candidatos.length > 1
                                                ? `${entrevistaSelecionada.candidatos.length} candidatos vinculados`
                                                : 'Candidato(a) selecionado(a)'}
                                        </p>
                                    </div>
                                    <span
                                        className={`px-2 py-0.5 rounded text-xs font-semibold shrink-0 ${
                                            ESTILO_TIPO[
                                                entrevistaSelecionada.tipoVisual
                                            ].badgeCor
                                        }`}
                                    >
                                        {entrevistaSelecionada.nomeTipoEntrevista}
                                    </span>
                                </div>

                                <div className='flex flex-col gap-2.5 text-base font-(family-name:--font-jost) text-black p-3 rounded-md border shadow-sm'>
                                    <div className='flex items-center gap-2'>
                                        <Briefcase className='w-4 h-4 shrink-0 text-blue-950' />
                                        <span className='font-medium line-clamp-2'>
                                            {entrevistaSelecionada.titulo}
                                        </span>
                                    </div>

                                    <div className='flex items-center gap-2'>
                                        <Clock className='w-4 h-4 shrink-0 text-blue-950' />
                                        <span>
                                            {format(
                                                entrevistaSelecionada.dataInicio,
                                                "EEEE, dd 'de' MMMM",
                                                { locale: ptBR }
                                            )}{' '}
                                            •{' '}
                                            <strong className='font-medium text-blue-950'>
                                                {entrevistaSelecionada.horarioInicio}{' '}
                                                -{' '}
                                                {entrevistaSelecionada.horarioFim}
                                            </strong>
                                        </span>
                                    </div>

                                    <div className='flex items-start gap-2'>
                                        <User className='w-4 h-4 shrink-0 mt-1 text-blue-950' />
                                        <span>
                                            Avaliadores:{' '}
                                            <strong className='font-medium text-blue-950'>
                                                {entrevistaSelecionada.avaliadores}
                                            </strong>
                                        </span>
                                    </div>
                                </div>

                                {/* Ações da Sala */}
                                <div className='flex flex-col gap-2 pt-1'>
                                    <button
                                        type='button'
                                        disabled={!entrevistaSelecionada.linkMeet}
                                        onClick={() =>
                                            abrirChamada(
                                                entrevistaSelecionada.linkMeet
                                            )
                                        }
                                        className='botaoEscuro disabled:opacity-50'
                                    >
                                        <Video className='w-5 h-5' />
                                        Ingressar na chamada
                                    </button>

                                    <button
                                        type='button'
                                        disabled={!entrevistaSelecionada.linkMeet}
                                        onClick={() =>
                                            copiarLinkMeet(
                                                entrevistaSelecionada.linkMeet
                                            )
                                        }
                                        className='botaoClaro disabled:opacity-50'
                                    >
                                        {copiado ? (
                                            <>
                                                <Check className='w-4 h-4 text-blue-950' />
                                                <span className='text-blue-950'>
                                                    Link da sala copiado!
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className='w-4 h-4 shrink-0' />
                                                <span className='text-xs truncate'>
                                                    {entrevistaSelecionada.linkMeet.replace(
                                                        /^https?:\/\//,
                                                        ''
                                                    )}
                                                </span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </aside>

                    {/* Grade Principal de Horários da Semana (Seg a Sex) */}
                    <div className='gradeSemanaCard'>
                        <div className='cabecalhoGradeSemana'>
                            <div className='flex items-center justify-center' />
                            {diasSemana.map((dia) => {
                                const ehHoje = isSameDay(dia, hoje);
                                const ehSelecionado = isSameDay(dia, dataBase);
                                return (
                                    <div
                                        key={dia.toISOString()}
                                        onClick={() => setDataBase(dia)}
                                        className='celulaDiaCabecalho cursor-pointer hover:bg-blue-100/40 transition-colors'
                                    >
                                        <span className='text-sm font-semibold uppercase tracking-wider text-blue-950'>
                                            {format(dia, 'EEE', {
                                                locale: ptBR,
                                            })}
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

                        {carregando ? (
                            <div className='p-8 text-center text-sm text-blue-950/70'>
                                Carregando entrevistas...
                            </div>
                        ) : (
                            <div className='corpoGradeHorarios'>
                                {HORARIOS_GRADE.map((horario) => (
                                    <div key={horario} className='linhaHorario'>
                                        <div className='colunaHoraLabel'>
                                            {horario}
                                        </div>

                                        {diasSemana.map((dia) => {
                                            const horaLinha =
                                                horario.split(':')[0];

                                            const eventosDoSlot =
                                                entrevistasFiltradas.filter(
                                                    (ev) =>
                                                        isSameDay(
                                                            ev.dataInicio,
                                                            dia
                                                        ) &&
                                                        ev.horarioInicio.split(
                                                            ':'
                                                        )[0] === horaLinha
                                                );

                                            return (
                                                <div
                                                    key={`${dia.toISOString()}-${horario}`}
                                                    className='celulaSlotHorario'
                                                >
                                                    {eventosDoSlot.map(
                                                        (evento) => (
                                                            <button
                                                                key={evento.id}
                                                                type='button'
                                                                style={calcularEstiloDuracao(
                                                                    evento.horarioInicio,
                                                                    evento.horarioFim
                                                                )}
                                                                onClick={() =>
                                                                    setEntrevistaSelecionada(
                                                                        evento
                                                                    )
                                                                }
                                                                className={`cardEventoGrade ${
                                                                    ESTILO_TIPO[
                                                                        evento
                                                                            .tipoVisual
                                                                    ].classe
                                                                } ${
                                                                    entrevistaSelecionada?.id ===
                                                                    evento.id
                                                                        ? 'ring-2 ring-blue-950 ring-offset-1 z-20'
                                                                        : ''
                                                                }`}
                                                            >
                                                                <div className='flex items-center justify-between gap-1'>
                                                                    <span className='text-xs font-semibold'>
                                                                        {
                                                                            evento.horarioInicio
                                                                        }{' '}
                                                                        -{' '}
                                                                        {
                                                                            evento.horarioFim
                                                                        }
                                                                    </span>
                                                                    <Video className='w-3.5 h-3.5 shrink-0 opacity-85' />
                                                                </div>
                                                                <p className='font-semibold text-sm leading-tight truncate mt-0.5'>
                                                                    {
                                                                        evento.candidatoResumo
                                                                    }
                                                                </p>
                                                                <p className='text-sm opacity-85 truncate'>
                                                                    {
                                                                        evento.titulo
                                                                    }
                                                                </p>
                                                            </button>
                                                        )
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}