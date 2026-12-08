'use client';

import { useState } from 'react';
import GhostFibers from '@/components/reactbits/GhostFibers';
import './enviarEmail.css';
import Reveal from '@/components/Reveal';
import { useRecuperacaoSenha } from '@/hooks/useRecuperacaoSenha';

export default function EnviarEmailPage() {
    const [email, setEmail] = useState('');
    const { solicitarCodigo, loading } = useRecuperacaoSenha();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await solicitarCodigo(email);
    };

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
                            Digite o email para o código de redefinição ser enviado
                        </p>
                    </div>

                    <form className='formularioEnviarEmail' onSubmit={handleSubmit}>
                        <div className='campoEmail'>
                            <label className='label text-base sm:text-lg' htmlFor='email'>Email:</label>
                            <div className='relative flex items-center w-full'>
                                <input
                                    className='input w-full'
                                    type='email'
                                    id='email'
                                    name='email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='Digite o email utilizado'
                                    disabled={loading}
                                    required
                                />
                            </div>
                        </div>
                        <div className='acoesFormulario'>
                            <button className='botaoEscuro' type='submit' disabled={loading}>
                                {loading ? 'Enviando...' : 'Enviar código'}
                            </button>
                        </div>
                    </form>
                </Reveal>
            </section>
        </main>
    );
}