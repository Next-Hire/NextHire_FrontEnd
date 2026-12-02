'use client';
import LightRays from '@/components/reactbits/LightRays';
import './home.css';
import Header from '@/components/header/header';
import { Rocket, UserRoundCheck } from 'lucide-react';
import CardVaga from '@/components/cardVaga/cardVaga';


export default function CadastroPage() {
    return (
        <main className='flex flex-col justify-center'>
            <Header />
            <div className='fixed inset-0 -z-10'>
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#063ed4"
                    raysSpeed={1}
                    lightSpread={0.38}
                    rayLength={3}
                    glow={0.6}
                    haze={0.25}
                    followMouse
                    mouseInfluence={0.1}
                    rayDensity={1}
                    tilt={0}
                    raySharpness={0.35}
                    atmosphere={1}
                    intensity={1}
                    fadeDistance={1}
                    saturation={0.75}
                    noiseAmount={0}
                    distortion={0}
                    pulsating={false}
                    cursorShadow
                    clickPulse
                    intro
                    lightMode
                />
            </div>
            <section className='flex flex-col justify-center items-center h-[90vh]'>
                <div className='flex flex-col items-start gap-12 w-[80%] '>
                    <h1 className='w-160 text-6xl font-semibold font-(family-name:--font-instrument-sans) text-blue-950'>Encontre sua próxima vaga com o NextHire</h1>
                    <h2 className='w-140 text-2xl font-semibold text-blue-950'>Conectamos você a sua próxima vaga na Vortex, para que seja possível continuar gerando soluções úteis e precisas para tecnologia.</h2>
                    <button className='botaoEscuro'>
                        Confira nosssas vagas
                    </button>
                </div>
            </section>
            <section className='flex flex-col justify-center items-center min-h-[100vh] w-full py-12 px-4 sm:px-6 lg:px-0'>
                <div className='flex flex-col items-start gap-8 w-full max-w-6xl lg:w-[80%]'>
                    <h2 className='titulo text-3xl'>As portas estão sempre abertas para a inovação</h2>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full'>
                        <div className='card flex flex-col justify-between gap-4 my-0! p-6! sm:p-8! border border-blue-950/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center justify-center p-3.5 bg-linear-to-b from-[#0A39B8] to-indigo-500 rounded-full shadow-md shrink-0'>
                                    <Rocket className='text-white h-8 w-8' />
                                </div>
                                <h3 className='text-blue-950 font-(family-name:--font-instrument-sans) font-bold text-xl sm:text-2xl'>Vagas atualizadas</h3>
                            </div>
                            <p className='text-blue-950/80 font-(family-name:--font-jost) font-medium text-base sm:text-lg leading-relaxed'>
                                Novas oportunidades publicadas a todo momento
                            </p>
                        </div>

                        <div className='card flex flex-col justify-between gap-4 my-0! p-6! sm:p-8! border border-blue-950/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center justify-center p-3.5 bg-linear-to-b from-[#0A39B8] to-indigo-500 rounded-full shadow-md shrink-0'>
                                    <UserRoundCheck className='text-white h-8 w-8' />
                                </div>
                                <h3 className='text-blue-950 font-(family-name:--font-instrument-sans) font-bold text-xl sm:text-2xl'>Candidatura rígida</h3>
                            </div>
                            <p className='text-blue-950/80 font-(family-name:--font-jost) font-medium text-base sm:text-lg leading-relaxed'>
                                Candidate-se e acompanhe tudo de um só lugar
                            </p>
                        </div>

                        <div className='card md:col-span-2 flex flex-col items-center gap-8 my-0! p-6! sm:p-10! border border-blue-950/10'>
                            <img src='/imgs/imgHome.png' alt='NextHire Candidato' className='w-32 h-32 rounded-full shadow-md' />
                            <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 w-full pt-6'>
                                <div className='flex flex-col items-center justify-center text-center gap-1 px-4'>
                                    <span className='text-4xl sm:text-5xl font-bold font-(family-name:--font-instrument-sans) bg-linear-to-b from-[#0A39B8] to-indigo-500 bg-clip-text text-transparent'>00</span>
                                    <p className='text-blue-950 font-(family-name:--font-jost) font-semibold text-base sm:text-lg'>Vagas abertas</p>
                                </div>
                                <div className='flex flex-col items-center justify-center text-center gap-1 px-4'>
                                    <span className='text-4xl sm:text-5xl font-bold font-(family-name:--font-instrument-sans) bg-linear-to-b from-[#0A39B8] to-indigo-500 bg-clip-text text-transparent'>00</span>
                                    <p className='text-blue-950 font-(family-name:--font-jost) font-semibold text-base sm:text-lg'>Setores para contratação</p>
                                </div>
                                <div className='flex flex-col items-center justify-center text-center gap-1 px-4'>
                                    <span className='text-4xl sm:text-5xl font-bold font-(family-name:--font-instrument-sans) bg-linear-to-b from-[#0A39B8] to-indigo-500 bg-clip-text text-transparent'>00</span>
                                    <p className='text-blue-950 font-(family-name:--font-jost) font-semibold text-base sm:text-lg'>Candidatos cadastrados</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='h-[100vh] w-3/4 self-center'>
                <h2 className='titulo text-3xl'>Vagas para seu perfil</h2>
                <p className='font-(family-name:--font-jost) text-blue-950 text-xl'>Separamos as vagas ideais com base no seu currículo, cadastre-se agora!</p>
                <div className='grid grid-cols-2 gap-6 w-full mt-6'>
                    <CardVaga /> <CardVaga /> <CardVaga /> <CardVaga />
                </div>
            </section>
        </main>
    );
}