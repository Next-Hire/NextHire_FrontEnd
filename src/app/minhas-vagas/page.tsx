
import HeaderCandidato from '@/components/header/headerCandidato';
import ListaVagaCandidato from '@/components/listaVaga/listaVagaCandidato';
import Reveal from '@/components/Reveal';
import { Undo2 } from 'lucide-react';
import './minhasVagas.css';

export default function VagasPage() {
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
                        Acompanhe suas vagas candidatadas
                    </p>
                </Reveal>
                <Reveal delay={100} className='w-full'>
                    <div className='scrollFiltros'>
                        <div className='flex items-center gap-3 sm:gap-6 lg:gap-10 w-max mx-auto px-1'>
                            <button type='button' className='shrink-0 whitespace-nowrap cursor-pointer font-(family-name:--font-jost) bg-blue-950 rounded-md text-white py-1.5 px-5 sm:px-6 text-sm sm:text-base font-semibold transition-opacity hover:opacity-90'>
                                Todas
                            </button>
                            <button type='button' className='shrink-0 whitespace-nowrap cursor-pointer font-(family-name:--font-jost) bg-blue-950 rounded-md text-white py-1.5 px-5 sm:px-6 text-sm sm:text-base font-semibold transition-opacity hover:opacity-90'>
                                Abertas
                            </button>
                            <button type='button' className='shrink-0 whitespace-nowrap cursor-pointer font-(family-name:--font-jost) bg-blue-950 rounded-md text-white py-1.5 px-5 sm:px-6 text-sm sm:text-base font-semibold transition-opacity hover:opacity-90'>
                                Em processo
                            </button>
                            <button type='button' className='shrink-0 whitespace-nowrap cursor-pointer font-(family-name:--font-jost) bg-blue-950 rounded-md text-white py-1.5 px-5 sm:px-6 text-sm sm:text-base font-semibold transition-opacity hover:opacity-90'>
                                Encerradas
                            </button>
                        </div>
                    </div>
                </Reveal>
            </section>
            <section className='w-full max-w-6xl lg:w-[80%] mx-auto px-4 sm:px-6 lg:px-0 flex justify-center pb-12'>
                <ListaVagaCandidato />
            </section>
        </main>
    );
}