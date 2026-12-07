'use client';

import { useState } from 'react';
import Header from '@/components/header/header';
import "@/app/anotacoes-entrevista/anotacoesEntrevista.css"
import { ArrowLeft } from 'lucide-react';
import { SelectItem, SelectPopup, SelectPortal, SelectPositioner, SelectRoot, SelectTrigger, SelectValue } from '@/components/select/select';

export default function VagasPage() {
    const [decisao, setDecisao] = useState('');

    return (
        <main className='flex flex-col justify-center gap-6'>
            <Header />
            <section className='flex flex-col w-[80%] pl-38 gap-5'>
                <div className='flex items-center gap-4'>
                    <button
                        type='button'
                        aria-label='Voltar'
                        className='text-blue-950 hover:opacity-75 transition-opacity cursor-pointer'
                    >
                        <ArrowLeft className='w-7 h-7' />
                    </button>
                    <h1 className='titulo'>Entrevista com Candidato1    |   Back-end(Python/Django)</h1>
                </div>
                <div className='flex justify-between w-110 items-center'>
                    <div className='flex'>
                        <p className='font-(family-name:--font-instrument-sans) font-medium text-base pr-2'>Data: </p>
                        <p className='font-(family-name:--font-instrument-sans) font-medium text-base text-blue-950'>11/11/2026</p>
                    </div>
                    <div className='flex'>
                        <p className='font-(family-name:--font-instrument-sans) font-medium text-base pr-2'>Início: </p>
                        <p className='font-(family-name:--font-instrument-sans) font-medium text-base text-blue-950'>11:12</p>
                    </div>
                    <div className='flex'>
                        <p className='font-(family-name:--font-instrument-sans) font-medium text-base pr-2'>Término: </p>
                        <p className='font-(family-name:--font-instrument-sans) font-medium text-base text-blue-950'>00:00</p>
                    </div>
                </div>
            </section>
            <section className='flex flex-col w-[80%] p-5 ml-38 gap-8 rounded-lg bg-white shadow-lg'>
                <div className='flex flex-col gap-4'>
                    <h2 className='text-2xl text-blue-950 font-semibold font-(family-name:--font-instrument-sans)'>Candidato</h2>
                    <span className='flex justify-between w-170 text-base text-blue-950 font-semibold font-(family-name:--font-jost) '>
                        <p className='bg-blue-500/15 rounded-sm px-4'>00 anos</p>
                        <p className='bg-blue-500/15 rounded-sm px-4'>São Paulo - SP</p>
                        <p className='bg-blue-500/15 rounded-sm px-4'>Experiência? Sim</p>
                        <p className='bg-blue-500/15 rounded-sm px-4'>Formado em: Cibersegurança</p>
                    </span>
                    <hr></hr>
                </div>
                <div className='flex flex-col gap-5'>
                    <h2 className='text-2xl text-blue-950 font-semibold font-(family-name:--font-instrument-sans)'>Avaliar candidato</h2>

                    <h3 className='text-xl text-blue-950 font-semibold font-(family-name:--font-instrument-sans)'>Habilidades avaliadas no questionário</h3>
                    <div className='flex gap-5'>

                        <span className='bg-blue-950 text-white rounded-md font-(family-name:--font-jost) text-base flex flex-row items-center w-auto gap-5 py-2 px-5'>
                            Liderança
                            <SelectRoot defaultValue='7'>
                                <SelectTrigger className='cursor-pointer h-7 w-14 px-2 py-0 border border-blue-950 bg-blue-100 text-blue-950 font-bold rounded-md'>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                                <SelectItem key={num} value={String(num)}>
                                                    {num}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </span>
                        <span className='bg-blue-950 text-white rounded-md font-(family-name:--font-jost) text-base flex flex-row items-center w-auto gap-5 py-2 px-5'>
                            Comunicação
                            <SelectRoot defaultValue='7'>
                                <SelectTrigger className='cursor-pointer h-7 w-14 px-2 py-0 border border-blue-950 bg-blue-100 text-blue-950 font-bold rounded-md'>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                                <SelectItem key={num} value={String(num)}>
                                                    {num}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </span>
                        <span className='bg-blue-950 text-white rounded-md font-(family-name:--font-jost) text-base flex flex-row items-center w-auto gap-5 py-2 px-5'>
                            Empatia
                            <SelectRoot defaultValue='7'>
                                <SelectTrigger className='cursor-pointer h-7 w-14 px-2 py-0 border border-blue-950 bg-blue-100 text-blue-950 font-bold rounded-md'>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                                <SelectItem key={num} value={String(num)}>
                                                    {num}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </span>
                    </div>
                </div>
                <div className='flex flex-col gap-5'>
                    <h3 className='text-xl text-blue-950 font-semibold font-(family-name:--font-instrument-sans)'>Anotações sobre o candidato</h3>
                    <div className='flex flex-col'>
                        <label className='label'>Anotações sobre o candidato</label>
                        <textarea
                            placeholder='Digite aqui pontos importantes notados durante a entrevista...'
                            className='border-2 border-blue-950 rounded-md min-h-28 w-full bg-white p-4 text-blue-950 font-(family-name:--font-jost) outline-none resize-y e'
                        />
                    </div>

                    <fieldset className='flex flex-col gap-3'>
                        <legend className='label'>Recomendação</legend>
                        <div className='flex flex-wrap gap-4'>
                            <label
                                className={`flex items-center gap-3 px-4 py-1 rounded-lg border-2 font-(family-name:--font-jost) font-semibold text-base cursor-pointer transition-all duration-200 select-none ${decisao === 'avancar'
                                    ? 'border-blue-950 bg-blue-950 text-white shadow-sm'
                                    : 'border-blue-950/30 bg-white text-blue-950 hover:border-blue-950 hover:bg-blue-50'
                                    }`}
                            >
                                <input
                                    type='radio'
                                    name='decisaoCandidato'
                                    value='avancar'
                                    checked={decisao === 'avancar'}
                                    onChange={(e) => setDecisao(e.target.value)}
                                    className='sr-only'
                                />
                                <span
                                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${decisao === 'avancar' ? 'border-white' : 'border-blue-950/50'
                                        }`}
                                >
                                    {decisao === 'avancar' && <span className='w-2 h-2 rounded-full bg-white' />}
                                </span>
                                <span>Avançar</span>
                            </label>

                            <label
                                className={`flex items-center gap-3 px-4 py-1 rounded-lg border-2 font-(family-name:--font-jost) font-semibold text-base cursor-pointer transition-all duration-200 select-none ${decisao === 'considerar'
                                    ? 'border-blue-950 bg-blue-950 text-white shadow-sm'
                                    : 'border-blue-950/30 bg-white text-blue-950 hover:border-blue-950 hover:bg-blue-50'
                                    }`}
                            >
                                <input
                                    type='radio'
                                    name='decisaoCandidato'
                                    value='considerar'
                                    checked={decisao === 'considerar'}
                                    onChange={(e) => setDecisao(e.target.value)}
                                    className='sr-only'
                                />
                                <span
                                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${decisao === 'considerar' ? 'border-white' : 'border-blue-950/50'
                                        }`}
                                >
                                    {decisao === 'considerar' && <span className='w-2 h-2 rounded-full bg-white' />}
                                </span>
                                <span>Considerar</span>
                            </label>

                            <label
                                className={`flex items-center gap-3 px-4 py-1 rounded-lg border-2 font-(family-name:--font-jost) font-semibold text-base cursor-pointer transition-all duration-200 select-none ${decisao === 'nao_avancar'
                                    ? 'border-blue-950 bg-blue-950 text-white shadow-sm'
                                    : 'border-blue-950/30 bg-white text-blue-950 hover:border-blue-950 hover:bg-blue-50'
                                    }`}
                            >
                                <input
                                    type='radio'
                                    name='decisaoCandidato'
                                    value='nao_avancar'
                                    checked={decisao === 'nao_avancar'}
                                    onChange={(e) => setDecisao(e.target.value)}
                                    className='sr-only'
                                />
                                <span
                                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${decisao === 'nao_avancar' ? 'border-white' : 'border-blue-950/50'
                                        }`}
                                >
                                    {decisao === 'nao_avancar' && <span className='w-2 h-2 rounded-full bg-white' />}
                                </span>
                                <span>Não avançar</span>
                            </label>
                        </div>
                    </fieldset>
                </div>
                <div className='flex flex-col gap-5 justify-end'>
                    <div>

                        <label className='label'>Envie um feedback para o candidato por e-mail</label>
                        <textarea
                            placeholder='Digite aqui pontos importantes notados durante a entrevista...'
                            className='mt-2 border-2 border-blue-950 rounded-md min-h-28 w-full bg-white p-4 text-blue-950 font-(family-name:--font-jost) outline-none resize-y e'
                        />
                    </div>
                    <div className='flex self-end w-50'>

                        <button className='botaoEscuro'>Enviar por e-mail</button>
                    </div>
                </div>
            </section>
            <div className='flex flex-row gap-5 justify-end pr-38 my-6'>
                <button className='botaoClaro'>Salvar anotações</button>
                <button className='botaoEscuro'>Próxima entrevista</button>
            </div>
        </main>
    );
}