'use client';
import LightRays from '@/components/reactbits/LightRays';
import './home.css';
import Header from '@/components/header/header';
import { Rocket, UserRoundCheck } from 'lucide-react';


export default function CadastroPage() {
    return (
        <main className=''>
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
            <section className='flex flex-col justify-between items-center h-[90vh] w-[80%]'>
                <h2 className='text-4xl font-semibold text-blue-950 font-(family-name:--font-instrument-sans) self-start pl-38'>As portas estão sempre abertas para a inovação</h2>

                <div className="grid grid-cols-3 gap-4">
                    <div className="...">01</div>
                    <div className="...">02</div>
                    <div className="...">03</div>
                    <div className="col-span-2 ...">04</div>
                    <Rocket className='text-white' />
                    <UserRoundCheck className='text-white' />
                </div>
            </section>
        </main>
    );
}