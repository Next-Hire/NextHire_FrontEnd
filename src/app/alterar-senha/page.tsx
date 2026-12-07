'use client';

import { useState } from 'react';
import GhostFibers from '@/components/reactbits/GhostFibers';
import './alterarSenha.css';
import Reveal from '@/components/Reveal';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AlterarSenhaPage() {
    const [mostrarNovaSenha, setMostrarNovaSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

    const router = useRouter();

    const irPraLogin = () => {
        router.push('/login');
    }

    return (
        <main className='alterarSenhaPage'>
            <div className='fixed inset-0 -z-10'>
                <GhostFibers
                    glowColor="#c4d0e7"
                    layers={3}
                    twist={0.65}
                    threads={160}
                    fiberStyle="dots"
                    depthOfField={0.75}
                    hoverEffect="focus"
                    intro={true}
                    mouseInteraction={true}
                    lineColor="#0952d5"
                    secondaryColor="#c4d0e7"
                    waves={0}
                    volume={1.5}
                    spread={1.3}
                    scale={1}
                    rotation={19}
                    perspective={0}
                    density={2}
                    thickness={1.1}
                    foldGlow={3}
                    speed={0}
                    flow={-0.15}
                    rollSpeed={-0.61}
                    focusDepth={-0.15}
                    particles={0.2}
                    sparkle={0.8}
                    glow={0.75}
                    brightness={0.95}
                    vignette={0}
                    grain={0}
                    mouseStrength={2}
                    lightMode
                />
            </div>

            <section className='cardAlterarSenha'>
                <Reveal delay={0} className='w-full flex flex-col items-center gap-4 sm:gap-5'>
                    <div className='cabecalhoAlterarSenha'>
                        <h1 className='titulo text-3xl sm:text-4xl text-center place-self-center w-full'>Alterar senha</h1>
                        <p className='subtituloAlterarSenha'>
                            Digite o código enviado e sua nova senha para redefinir o acesso
                        </p>
                    </div>

                    <form className='formularioAlterarSenha'>
                        <div className='campoFormulario'>
                            <label className='label text-base sm:text-lg' htmlFor='codigo'>Código:</label>
                            <div className='relative flex items-center w-full'>
                                <input
                                    className='input w-full'
                                    type='text'
                                    id='codigo'
                                    name='codigo'
                                    placeholder='Digite o código recebido'
                                    required
                                />
                            </div>
                        </div>

                        <div className='campoFormulario'>
                            <label className='label text-base sm:text-lg' htmlFor='novaSenha'>Nova senha:</label>
                            <div className='relative flex items-center w-full'>
                                <input
                                    className='input w-full pr-11'
                                    type={mostrarNovaSenha ? 'text' : 'password'}
                                    id='novaSenha'
                                    name='novaSenha'
                                    placeholder='Digite a nova senha'
                                    required
                                />
                                <button
                                    type='button'
                                    onClick={() => setMostrarNovaSenha((prev) => !prev)}
                                    aria-label={mostrarNovaSenha ? 'Ocultar nova senha' : 'Mostrar nova senha'}
                                    className='absolute right-3 text-blue-950/70 hover:text-blue-950 transition-colors cursor-pointer'
                                >
                                    {mostrarNovaSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className='campoFormulario'>
                            <label className='label text-base sm:text-lg' htmlFor='confirmarSenha'>Confirmar senha:</label>
                            <div className='relative flex items-center w-full'>
                                <input
                                    className='input w-full pr-11'
                                    type={mostrarConfirmarSenha ? 'text' : 'password'}
                                    id='confirmarSenha'
                                    name='confirmarSenha'
                                    placeholder='Confirme a nova senha'
                                    required
                                />
                                <button
                                    type='button'
                                    onClick={() => setMostrarConfirmarSenha((prev) => !prev)}
                                    aria-label={mostrarConfirmarSenha ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'}
                                    className='absolute right-3 text-blue-950/70 hover:text-blue-950 transition-colors cursor-pointer'
                                >
                                    {mostrarConfirmarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className='acoesFormulario'>
                            <button className='botaoEscuro' type='submit' onClick={irPraLogin}>Alterar senha</button>
                        </div>
                    </form>
                </Reveal>
            </section>
        </main>
    );
}
