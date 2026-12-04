'use client';

import Header from '@/components/header/header';
import './detalheVaga.css';
import InformacoesVaga from '@/components/detalhesVaga/informacoesVaga';
import { SquarePen } from 'lucide-react';

export default function DetalheVagaPage() {
    return (
        <main className='flex flex-col justify-center'>
            <Header />
            <section className='flex flex-col w-[80%] pl-38 pt-10 gap-5'>
                <h1 className='titulo'>Desenvolvedor Pleno - Back-end(Python/Django)</h1>
                <div className='flex justify-between w-210'>
                    <div className='flex'>
                        <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Publicação: </p>
                        <p className='font-(family-name:--font-jost) font-bold text-blue-950'>11/11/2026</p>
                    </div>
                    <div className='flex'>
                        <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Encerramento: </p>
                        <p className='font-(family-name:--font-jost) font-bold text-blue-950'>11/12/2026</p>
                    </div>
                    <div className='flex'>
                        <p className='font-(family-name:--font-jost) text-base font-semibold pr-2'>Incritos: </p>
                        <p className='font-(family-name:--font-jost) font-bold text-blue-950'>000</p>
                    </div>
                    <p className={`w-40 text-center text-sm font-semibold font-(family-name:--font-jost)  rounded-md px-5 py-1 shadow-sm bg-green-100 text-green-900`}>
                        Prioridade Baixa
                    </p>
                </div>
            </section>
            <section className='flex flex-col justify-center items-center'>
                <InformacoesVaga />
            </section>
            <div className='flex justify-end my-6 mb-15 mr-38'>
                <button className='botaoClaro mx-8' onClick={() => window.location.href = '/editar-vaga'}>Editar vaga <SquarePen /></button>

                <button type='button' className='botaoEscuro'>
                    Baixar vaga
                </button>
            </div>
        </main>
    );
}