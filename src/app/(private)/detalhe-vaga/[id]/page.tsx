'use client';

import { ArrowLeft, SquarePen } from 'lucide-react';
import Header from '@/components/header/header';
import './detalheVaga.css';
import InformacoesVaga from '@/components/detalhesVaga/informacoesVaga';
import { useEffect } from 'react';
import { useVagas } from '@/hooks/useVagas';
import { useParams, useRouter } from 'next/navigation';

export default function DetalheVagaPage() {
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const vagaId = params.id;

    const {
        vagaBuscada,
        obterVagaPorId,
        enviarVagaParaGestores,
        enviandoVaga,
        mensagemEnvio,
        baixarVagaPdf,
        baixandoVaga,
        erro
    } = useVagas();

    useEffect(() => {
        if (vagaId)
            obterVagaPorId(Number(vagaId));
    }, []);

    const formatarData = (data?: Date | string | null) => {
        if (!data) return "";
        return new Date(data).toLocaleDateString("pt-BR");
    };

    return (
        <main className='flex flex-col justify-center gap-6'>
            <Header />
            <section className='flex flex-col w-[80%] pl-38 py-5 gap-5'>
                <div className='flex items-center gap-4'>
                    <button
                        type='button'
                        onClick={() => router.back()}
                        aria-label='Voltar'
                        className='text-blue-950 hover:opacity-75 transition-opacity cursor-pointer'
                    >
                        <ArrowLeft className='w-7 h-7' />
                    </button>
                    <h1 className='titulo'>{vagaBuscada?.titulo}</h1>
                </div>
                <div className='flex justify-between w-210 items-center'>
                    <div className='flex'>
                        <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Publicação: </p>
                        <p className='font-(family-name:--font-jost) font-bold text-blue-950'>{formatarData(vagaBuscada?.dataAbertura)}</p>
                    </div>
                    <div className='flex'>
                        <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Encerramento: </p>
                        <p className='font-(family-name:--font-jost) font-bold text-blue-950'>{formatarData(vagaBuscada?.dataFechamento)}</p>
                    </div>
                    <div className='flex'>
                        <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Inscritos: </p>
                        <p className='font-(family-name:--font-jost) font-bold text-blue-950'>{vagaBuscada?.totalIncritos}</p>
                    </div>
                    <p className={`rounded-lg flex items-center justify-center text-md font-semibold px-4 py-1 text-center whitespace-nowrap font-(family-name:--font-jost) text-green-900 bg-green-200`}>
                        Prioridade {vagaBuscada?.nivelPrioridade ?? '-'}
                    </p>
                </div>
            </section>
            <section className='flex flex-col justify-center items-center'>
                {vagaBuscada === null ? (<p>Vaga não encontrada</p>) :
                    (
                        <InformacoesVaga vaga={vagaBuscada} />
                    )}
            </section>
            <div className='flex justify-end my-6 mb-15 mr-38'>
                <button
                    type='button'
                    className="botaoClaro"
                    onClick={() => router.push(`/formulario-vaga/${vagaId}`)}
                >
                    Editar vaga
                    <SquarePen size={24} />
                </button>

                <button
                    type='button'
                    className='botaoEscuro mx-8 flex items-center gap-2'
                    onClick={() => baixarVagaPdf(Number(vagaId))}
                    disabled={baixandoVaga}
                >
                    {baixandoVaga ? 'Baixando...' : 'Baixar vaga'}
                </button>

                <button
                    type='button'
                    className='botaoEscuro'
                    onClick={() => enviarVagaParaGestores(Number(vagaId))}
                    disabled={enviandoVaga}
                >
                    {enviandoVaga ? 'Enviando...' : 'Enviar vaga'}
                </button>
            </div>
            {(mensagemEnvio || erro) && (
                <div className='flex justify-end mr-38'>
                    {typeof mensagemEnvio === "string" && mensagemEnvio && (
                        <p className='text-green-700 font-semibold'>{mensagemEnvio}</p>
                    )}
                    {typeof erro === "string" && erro && (
                        <p className='text-red-700 font-semibold'>{erro}</p>
                    )}
                </div>
            )}
        </main>
    );
}
