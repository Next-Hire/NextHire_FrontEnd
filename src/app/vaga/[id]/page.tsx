'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Check, Users } from 'lucide-react';
import HeaderCandidato from '@/components/headerCandidato/headerCandidato';
import InformacoesVaga from '@/components/detalhesVaga/informacoesVaga';
import { useAuth } from '@/context/AuthContext';
import { useCandidatoVagas } from '@/hooks/useCandidatoVagas';
import { candidatoVagaService } from '@/service/candidatoVagaService';
import { VagaRecebida } from '@/@types/vaga';

function formatarData(data?: Date | string | null) {
    if (!data) return '-';

    const dataConvertida = new Date(data);

    if (Number.isNaN(dataConvertida.getTime())) return String(data);

    return dataConvertida.toLocaleDateString('pt-BR');
}

export default function VagaCandidatoPage() {
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const vagaId = Number(params.id);

    const { usuario } = useAuth();
    const { idsCandidatados } = useCandidatoVagas();

    const [vaga, setVaga] = useState<VagaRecebida | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        if (!vagaId || Number.isNaN(vagaId)) {
            setErro('Vaga inválida.');
            setCarregando(false);
            return;
        }

        let ativo = true;

        setCarregando(true);
        setErro(null);

        candidatoVagaService
            .buscarVagaPorId(vagaId)
            .then((data) => {
                if (ativo) setVaga(data);
            })
            .catch((error) => {
                console.error('Erro ao carregar vaga', error);
                if (ativo) setErro('Não foi possível carregar a vaga.');
            })
            .finally(() => {
                if (ativo) setCarregando(false);
            });

        return () => {
            ativo = false;
        };
    }, [vagaId]);

    const candidatado = idsCandidatados.has(vagaId);

    const acaoPrincipal = () => {
        if (!usuario) {
            router.push('/login');
            return;
        }

        if (candidatado) {
            router.push('/minhas-vagas');
            return;
        }

        router.push(`/questionario/${vagaId}`);
    };

    return (
        <main className='flex flex-col justify-center gap-6 min-h-dvh'>
            <HeaderCandidato />

            {carregando && (
                <section className='flex items-center justify-center w-full min-h-[60dvh]'>
                    <p className='font-(family-name:--font-jost) font-semibold text-blue-950/80'>
                        Carregando vaga...
                    </p>
                </section>
            )}

            {!carregando && (erro || !vaga) && (
                <section className='flex flex-col items-center justify-center w-full min-h-[60dvh] gap-4 px-4'>
                    <p className='font-(family-name:--font-jost) font-semibold text-blue-950'>
                        {erro ?? 'Vaga não encontrada.'}
                    </p>
                    <button
                        type='button'
                        className='botaoClaro'
                        onClick={() => router.push('/candidato')}
                    >
                        Voltar para as vagas
                    </button>
                </section>
            )}

            {!carregando && vaga && (
                <>
                    <section className='flex flex-col w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-0 pt-6 gap-5'>
                        <div className='flex items-center gap-4'>
                            <button
                                type='button'
                                onClick={() => router.back()}
                                aria-label='Voltar'
                                className='text-blue-950 hover:opacity-75 transition-opacity cursor-pointer'
                            >
                                <ArrowLeft className='w-7 h-7' />
                            </button>
                            <h1 className='titulo'>{vaga.titulo}</h1>
                        </div>

                        <div className='flex flex-wrap justify-between gap-4 items-center'>
                            <div className='flex'>
                                <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Publicação: </p>
                                <p className='font-(family-name:--font-jost) font-bold text-blue-950'>{formatarData(vaga.dataAbertura)}</p>
                            </div>
                            <div className='flex'>
                                <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Encerramento: </p>
                                <p className='font-(family-name:--font-jost) font-bold text-blue-950'>{formatarData(vaga.dataFechamento)}</p>
                            </div>
                            <div className='flex items-center'>
                                <Users className='w-4 h-4 text-blue-950 mr-1' />
                                <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Inscritos: </p>
                                <p className='font-(family-name:--font-jost) font-bold text-blue-950'>{vaga.totalIncritos ?? 0}</p>
                            </div>
                            <p className='rounded-lg flex items-center justify-center text-md font-semibold px-4 py-1 text-center whitespace-nowrap font-(family-name:--font-jost) text-green-900 bg-green-200'>
                                Prioridade {vaga.nivelPrioridade ?? '-'}
                            </p>
                        </div>
                    </section>

                    <section className='flex flex-col justify-center items-center px-4 sm:px-6'>
                        <InformacoesVaga vaga={vaga} />
                    </section>

                    <div className='flex justify-center sm:justify-end w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-0 pb-12'>
                        <button
                            type='button'
                            className='botaoEscuro w-full! sm:w-auto!'
                            onClick={acaoPrincipal}
                        >
                            {!usuario
                                ? 'Entrar para se candidatar'
                                : candidatado
                                    ? <><Check className='w-4 h-4' /> Ver minha candidatura</>
                                    : 'Candidatar-se'}
                        </button>
                    </div>
                </>
            )}
        </main>
    );
}
