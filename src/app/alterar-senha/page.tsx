'use client';

import { useEffect, useState } from 'react';
import GhostFibers from '@/components/reactbits/GhostFibers';
import './alterarSenha.css';
import Reveal from '@/components/Reveal';
import { Eye, EyeOff } from 'lucide-react';
import { useRecuperacaoSenha } from '@/hooks/useRecuperacaoSenha';

export default function AlterarSenhaPage() {
    const [mostrarNovaSenha, setMostrarNovaSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

    const [email, setEmail] = useState('');
    const [emailPreenchidoAutomaticamente, setEmailPreenchidoAutomaticamente] = useState(false);
    const [codigo, setCodigo] = useState('');
    const [novaSenha, setNovaSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    const { redefinirSenha, loading, storageEmailKey } = useRecuperacaoSenha();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const emailUrl = params.get('email');
        const emailSalvo = sessionStorage.getItem(storageEmailKey);
        const emailEncontrado = emailUrl || emailSalvo || '';

        if (emailEncontrado) {
            setEmail(emailEncontrado);
            setEmailPreenchidoAutomaticamente(true);
        }
    }, [storageEmailKey]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await redefinirSenha({
            email,
            codigoVerificacao: codigo,
            novaSenha,
            confirmarSenha,
        });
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
                            Digite o código enviado e sua nova senha para redefinir o acesso
                        </p>
                    </div>

                    <form className='formularioAlterarSenha' onSubmit={handleSubmit}>
                        {!emailPreenchidoAutomaticamente && (
                            <div className='campoFormulario'>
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
                        )}

                        <div className='campoFormulario'>
                            <label className='label text-base sm:text-lg' htmlFor='codigo'>Código:</label>
                            <div className='relative flex items-center w-full'>
                                <input
                                    className='input w-full'
                                    type='text'
                                    id='codigo'
                                    name='codigo'
                                    value={codigo}
                                    onChange={(e) => setCodigo(e.target.value)}
                                    placeholder='Digite o código recebido'
                                    disabled={loading}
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
                                    value={novaSenha}
                                    onChange={(e) => setNovaSenha(e.target.value)}
                                    placeholder='Digite a nova senha'
                                    disabled={loading}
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
                                    value={confirmarSenha}
                                    onChange={(e) => setConfirmarSenha(e.target.value)}
                                    placeholder='Confirme a nova senha'
                                    disabled={loading}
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
                            <button className='botaoEscuro' type='submit' disabled={loading}>
                                {loading ? 'Alterando...' : 'Alterar senha'}
                            </button>
                        </div>
                    </form>
                </Reveal>
            </section>
        </main>
    );
}