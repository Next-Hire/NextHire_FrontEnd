'use client';
import './informacoesVaga.module.css';
import { VagaRecebida } from '@/@types/vaga';
interface vagaProps {
    vaga: VagaRecebida
};



export default function InformacoesVaga({vaga}: vagaProps) {
    console.log(vaga?.idiomasDesejados)
    
    return (
        <main className='flex flex-col justify-around bg-white rounded-lg w-[80%] p-8 pb-12 shadow-md gap-8'>

            <section className='flex flex-col justify-between h-full gap-8 mb-5'>
                <div className='flex flex-col'>
                    <h2 className='subtituloInfoVaga '>Descrição</h2>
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

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Responsável do setor</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.nomeAnalista}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Salário</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.remuneracao}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Cargo</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.cargo}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Período Vaga</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.dataAbertura?.toString()}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Idioma</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.idiomasDesejados?.join(', ')}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Experiência</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.tempoExperienciaDesejado}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Modelo de trabalho</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.modeloTrabalho}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Prioridade</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.nivelPrioridade}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Local</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.localEndereco}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Escala de trabalho</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.escalaTrabalho}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Tipo da vaga</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.tipoVaga}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Setor</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.nomeSetor}</p>
                </div>

                <div className='cardInfo'>
                    <h2 className='subtituloInfoVaga'>Regime contratual</h2>
                    <p className='paragrafoInfoVaga'>{vaga?.regimeContratual}</p>
                </div>
            </div>


            {/* Preciso retornar um array de habilidade... */}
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
                </div>
            </div>

        </main>
    );
}