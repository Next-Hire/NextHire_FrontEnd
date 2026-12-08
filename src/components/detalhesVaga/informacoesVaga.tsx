'use client';

import { useAuth } from '@/context/AuthContext';
import './informacoesVaga.module.css';
import { VagaRecebida } from '@/@types/vaga';

interface vagaProps {
    vaga: VagaRecebida
}

function formatarData(data?: Date | string | null) {
    if (!data) return '-';

    const dataConvertida = new Date(data);

    if (Number.isNaN(dataConvertida.getTime())) return String(data);

    return dataConvertida.toLocaleDateString('pt-BR');
}

function formatarMoeda(valor?: number) {
    if (typeof valor !== 'number') return '-';

    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
}

export default function InformacoesVaga({ vaga }: vagaProps) {
    const { empresaId } = useAuth();

    return (
        <main className='flex flex-col justify-around bg-white rounded-lg w-[80%] p-8 pb-12 shadow-md gap-8'>

            <section className='flex flex-col justify-between h-full gap-8 mb-5'>
                <div className='flex flex-col'>
                    <h2 className='subtituloInfoVaga'>Descrição</h2>
                    <p className='paragrafoInfoVaga'>
                        {vaga?.descricao}
                    </p>
                </div>
            </section>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Empresa</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.nomeEmpresa}</p>
                </div>

                {empresaId && (
                    <div className='cardInfo'>
                        <h2 className='subtituloInfoVaga'>Responsável do setor</h2>
                        <p className='paragrafoInfoVaga'>{vaga?.nomeAnalista}</p>
                    </div>
                )}

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Salário</h2>
                    <p className='paragrafoInfoVaga'>{formatarMoeda(vaga?.remuneracao)}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Cargo</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.cargo || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Período da vaga</h2>
                    <p className='paragrafoInfoVaga'>
                        {formatarData(vaga?.dataAbertura)} até {formatarData(vaga?.dataFechamento)}
                    </p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Idioma</h2>
                    <p className='paragrafoInfoVaga'>
                        {vaga?.idiomasDesejados?.length ? vaga.idiomasDesejados.join(', ') : '-'}
                    </p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Experiência</h2>
                    <p className='paragrafoInfoVaga'>
                        {vaga?.tempoExperienciaDesejado != null
                            ? `${vaga.tempoExperienciaDesejado} ano(s)`
                            : '-'}
                    </p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Modelo de trabalho</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.modeloTrabalho || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Prioridade</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.nivelPrioridade || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Local</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.localEndereco || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Escala de trabalho</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.escalaTrabalho || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Tipo da vaga</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.tipoVaga || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Setor</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.nomeSetor || '-'}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Regime contratual</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.regimeContratual || '-'}</p>
                </div>
            </div>

            <div className='flex flex-col justify-around'>
                <h2 className='subtituloCriarVaga'>Competências</h2>
                <div className='flex flex-wrap gap-4'>
                    {vaga?.habilidades?.map((hab) => (
                        <span key={hab.habilidadeId} className='tagCompetencia'>
                            {hab.nome}
                            <span className='flex items-center justify-center h-7 px-3 border border-blue-950 bg-blue-100 text-blue-950 font-bold rounded-md'>
                                {hab.nivelHabilidade}
                            </span>
                        </span>
                    ))}
                    {!vaga?.habilidades?.length && (
                        <p className='paragrafoInfoVaga'>Nenhuma competência informada.</p>
                    )}
                </div>
            </div>

        </main>
    );
}
