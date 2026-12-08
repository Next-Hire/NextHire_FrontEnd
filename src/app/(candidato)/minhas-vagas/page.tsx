'use client';

import { useEffect, useMemo, useState } from 'react';
import HeaderCandidato from '@/components/headerCandidato/headerCandidato';
import ListaVagaCandidato from '@/components/listaVaga/listaVagaCandidato';
import Reveal from '@/components/Reveal';
import { useAuth } from '@/context/AuthContext';
import { useCandidatoVagas } from '@/hooks/useCandidatoVagas';
import { candidatoQuestaoService } from '@/service/candidatoQuestaoService';
import { Undo2 } from 'lucide-react';
import './minhasVagas.css';

type FiltroMinhasVagas = 'todas' | 'abertas' | 'processo' | 'encerradas' | 'salvas';

const FILTROS: { id: FiltroMinhasVagas; label: string }[] = [
    { id: 'todas', label: 'Todas' },
    { id: 'abertas', label: 'Abertas' },
    { id: 'processo', label: 'Em processo' },
    { id: 'encerradas', label: 'Encerradas' },
    { id: 'salvas', label: 'Salvas' },
];

export default function VagasPage() {
    const { usuario } = useAuth();
    const {
        minhasVagas,
        vagasSalvas,
        idsCandidatados,
        idsSalvos,
        carregandoMinhas,
        carregandoSalvas,
        processando,
        salvarVaga,
        removerVagaSalva,
    } = useCandidatoVagas();
    const [filtro, setFiltro] = useState<FiltroMinhasVagas>('todas');
    const [respondidos, setRespondidos] = useState<Set<number>>(new Set());

    useEffect(() => {
        const candidatoId = usuario?.usuarioId;

        if (!candidatoId || minhasVagas.length === 0) {
            setRespondidos(new Set());
            return;
        }

        let ativo = true;

        Promise.all(
            minhasVagas.map(async (vaga) => {
                try {
                    const respostas = await candidatoQuestaoService.listarRespostas(
                        candidatoId,
                        vaga.vagaId
                    );
                    return respostas.length > 0 ? vaga.vagaId : null;
                } catch {
                    return null;
                }
            })
        ).then((ids) => {
            if (ativo) {
                setRespondidos(
                    new Set(ids.filter((id): id is number => id !== null))
                );
            }
        });

        return () => {
            ativo = false;
        };
    }, [usuario?.usuarioId, minhasVagas]);

    const vagasFiltradas = useMemo(() => {
        switch (filtro) {
            case 'abertas':
                return minhasVagas.filter((vaga) => vaga.statusVaga === true);
            case 'encerradas':
                return minhasVagas.filter((vaga) => vaga.statusVaga === false);
            case 'processo':
                return minhasVagas.filter(
                    (vaga) => vaga.statusVaga === true && respondidos.has(vaga.vagaId)
                );
            case 'salvas':
                return vagasSalvas;
            default:
                return minhasVagas;
        }
    }, [minhasVagas, vagasSalvas, filtro, respondidos]);

    return (
        <main className='flex flex-col min-h-dvh overflow-x-hidden'>
            <HeaderCandidato />
            <section className='flex flex-col items-center justify-center w-full max-w-6xl lg:w-[80%] mx-auto px-4 sm:px-6 lg:px-0 pt-6 sm:pt-8 pb-4 gap-2'>
                <a href='/candidato' className='flex items-center gap-2 text-sm sm:text-base text-blue-950 font-(family-name:--font-jost) font-semibold self-start cursor-pointer mb-2'>
                    <Undo2 className='w-5 h-5' /> Voltar
                </a>
                <Reveal delay={0} className='flex flex-col items-center gap-2 w-full text-center'>
                    <h1 className='titulo text-2xl! sm:text-3xl! lg:text-4xl! text-center'>Minhas vagas</h1>
                    <p className='font-(family-name:--font-instrument-sans) text-sm sm:text-base lg:text-lg font-semibold text-blue-950'>
                        Acompanhe suas candidaturas e vagas salvas
                    </p>
                </Reveal>
                <Reveal delay={100} className='w-full'>
                    <div className='scrollFiltros'>
                        <div className='flex items-center gap-3 sm:gap-6 lg:gap-10 w-max mx-auto px-1'>
                            {FILTROS.map((item) => (
                                <button
                                    key={item.id}
                                    type='button'
                                    onClick={() => setFiltro(item.id)}
                                    className={`shrink-0 whitespace-nowrap cursor-pointer font-(family-name:--font-jost) rounded-md py-1.5 px-5 sm:px-6 text-sm sm:text-base font-semibold transition-colors ${
                                        filtro === item.id
                                            ? 'bg-blue-950 text-white'
                                            : 'bg-blue-950/10 text-blue-950 hover:bg-blue-950/20'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </section>
            <section className='w-full max-w-6xl lg:w-[80%] mx-auto px-4 sm:px-6 lg:px-0 flex justify-center pb-12'>
                <ListaVagaCandidato
                    vagas={vagasFiltradas}
                    modoMinhasVagas={filtro !== 'salvas'}
                    modoSalvas={filtro === 'salvas'}
                    respondidos={respondidos}
                    candidatados={idsCandidatados}
                    salvas={idsSalvos}
                    salvando={processando}
                    onSalvar={salvarVaga}
                    onRemoverSalva={removerVagaSalva}
                    carregando={filtro === 'salvas' ? carregandoSalvas : carregandoMinhas}
                />
            </section>
        </main>
    );
}
