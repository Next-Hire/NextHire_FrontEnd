'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Briefcase, Check, Clock, Copy, User, Video } from 'lucide-react';
import type { EntrevistaEvento } from '@/@types/entrevistaTypes';
import { obterAvaliador } from '@/utils/entrevistaUtils';

interface DetalhesSalaMeetProps {
    entrevista: EntrevistaEvento | null;
}

export default function DetalhesSalaMeet({ entrevista }: DetalhesSalaMeetProps) {
    const [copiado, setCopiado] = useState(false);

    useEffect(() => {
        setCopiado(false);
    }, [entrevista?.id]);

    if (!entrevista) return null;

    const nomePrimeiroCandidato =
        entrevista.candidatos[0]?.nomeCandidato ?? entrevista.candidatoPrincipal;
    const temLink = Boolean(entrevista.linkMeet);

    const copiarLinkMeet = () => {
        if (!temLink) return;
        navigator.clipboard?.writeText(entrevista.linkMeet);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
    };

    const abrirLinkMeet = () => {
        if (!temLink) return;
        window.open(entrevista.linkMeet, '_blank', 'noopener,noreferrer');
    };

    return (
    <div className='bg-white rounded-lg p-5 shadow-md flex flex-col gap-4 border-t-4 border-blue-950'>
            <div className='flex items-center gap-3'>
                <div>
                    <h3 className='text-xl font-bold text-blue-950 font-(family-name:--font-instrument-sans) leading-tight'>
                        {nomePrimeiroCandidato}
                    </h3>
                    <p className='text-base text-blue-950/70 font-(family-name:--font-jost) font-medium'>
                        {entrevista.candidatos.length > 1
                            ? `+${entrevista.candidatos.length - 1} candidato(s)`
                            : 'Candidato(a) selecionado(a)'}
                    </p>
                </div>
            </div>

            <div className='flex flex-col gap-2.5 text-base font-(family-name:--font-jost) text-black p-3 rounded-md border shadow-sm'>
                <div className='flex items-center gap-2'>
                    <Briefcase className='w-4 h-4 text-blue-950 shrink-0' />
                    <span className='font-medium line-clamp-1'>
                        {entrevista.titulo}
                    </span>
                </div>

                <div className='flex items-center gap-2'>
                    <Clock className='w-4 h-4 text-blue-950 shrink-0' />
                    <span>
                        {format(entrevista.dataInicio, "EEEE, dd 'de' MMMM", {
                            locale: ptBR,
                        })}{' '}
                        •{' '}
                        <strong className='font-medium text-blue-950'>
                            {entrevista.horarioInicio} - {entrevista.horarioFim}
                        </strong>
                    </span>
                </div>

                <div className='flex items-center gap-2'>
                    <User className='w-4 h-4 text-blue-950 shrink-0' />
                    <span>
                        Avaliador:{' '}
                        <strong className='font-medium text-blue-950'>
                            {obterAvaliador(entrevista)}
                        </strong>
                    </span>
                </div>
            </div>

            {temLink ? (
                <div className='flex flex-col gap-2 pt-1'>
                    <button
                        type='button'
                        onClick={abrirLinkMeet}
                        className='botaoEscuro'
                    >
                        <Video className='w-5 h-5' />
                        Ingressar na chamada
                    </button>

                    <button
                        type='button'
                        onClick={copiarLinkMeet}
                        className='botaoClaro'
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
                                <Copy className='w-4 h-4' />
                                <span className='text-xs truncate'>
                                    {entrevista.linkMeet.replace(
                                        /^https?:\/\//i,
                                        ''
                                    )}
                                </span>
                            </>
                        )}
                    </button>
                </div>
            ) : (
                <p className='text-sm text-slate-500 font-(family-name:--font-jost) text-center pt-1'>
                    Link da chamada não informado.
                </p>
            )}
        </div>
    );
}