'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GhostFibers from '@/components/reactbits/GhostFibers';
import './login.css';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Building2, Eye, EyeOff, X } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [modalAdmAberto, setModalAdmAberto] = useState(false);

    const {
        email,
        setEmail,
        senha,
        setSenha,
        loading,
        erro,
        handleLogin,
        usuario,
    } = useAuth();

    useEffect(() => {
        if (usuario?.tipoUsuario?.toLowerCase() === 'adm') {
            setModalAdmAberto(true);
        }
    }, [usuario]);

    function realizarLogin(e: React.FormEvent) {
        e.preventDefault();
        handleLogin();
    }

    function handleConfirmarCadastroEmpresa() {
        setModalAdmAberto(false);
        router.push('/empresa');
    }

    function handleRecusarCadastroEmpresa() {
        setModalAdmAberto(false);
        router.push('/homeFuncionario');
    }

    return (
        <main className='cadastroPage'>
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

            <section className='containerForm'>
                <Reveal delay={0} className='w-full flex flex-col items-center gap-3 lg:gap-4'>
                    <h1 className='titulo text-center place-self-center w-full'>Login</h1>
                    <form className='formularioCadastro' onSubmit={realizarLogin}>
                        <div className='campoFormulario'>
                            <label className='label' htmlFor='email'>Email:</label>
                            <input
                                className='input'
                                type='email'
                                id='email'
                                name='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='emailfuncionario@vortex.com'
                            />
                        </div>

                        <div className='campoFormulario'>
                            <label className='label' htmlFor='senha'>Senha:</label>
                            <div className='relative flex items-center w-full'>
                                <input
                                    className='input w-full pr-10'
                                    type={mostrarSenha ? 'text' : 'password'}
                                    id='senha'
                                    name='senha'
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    placeholder='Digite a senha'
                                />
                                <button
                                    type='button'
                                    onClick={() => setMostrarSenha((prev) => !prev)}
                                    aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                                    className='absolute right-3 text-blue-950/70 hover:text-blue-950 transition-colors cursor-pointer'
                                >
                                    {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <Link
                                href='/enviar-email'
                                className='font-(family-name:--font-jost) text-blue-950 text-base font-semibold underline'
                            >
                                Esqueceu sua senha?
                            </Link>
                        </div>

                        <div className='acoesFormulario'>
                            <button className='botaoEscuro' type='submit' disabled={loading}>
                                {loading ? 'Entrando...' : 'Entrar'}
                            </button>
                            <p className='text-center font-(family-name:--font-jost) text-blue-950 mt-4'>Faça login com:</p>
                            <div className='flex flex-row gap-6 justify-center'>
                                <Link
                                    className='cursor-pointer bg-white w-10 flex justify-center items-center rounded-md h-10'
                                    href={"https://localhost:7232/api/v1/Autenticacao/google"}
                                >
                                    <Image
                                        src="https://thesvg.org/icons/google/default.svg"
                                        alt="Google"
                                        width={24}
                                        height={24}
                                    />
                                </Link>
                                <Link
                                    className='cursor-pointer bg-white w-10 flex justify-center items-center rounded-md h-10'
                                    href={"https://localhost:7232/api/v1/Autenticacao/linkedin"}
                                >
                                    <Image
                                        src="https://thesvg.org/icons/linkedin/default.svg"
                                        alt="LinkedIn"
                                        width={24}
                                        height={24}
                                    />
                                </Link>
                            </div>
                            <Link
                                href="/cadastro"
                                className='text-center font-(family-name:--font-jost) text-blue-950 my-4 font-semibold underline'
                            >
                                Ainda não tem uma conta? Cadastre-se!
                            </Link>
                        </div>
                    </form>
                </Reveal>
            </section>

            <aside className='containerBemVindo'>
                <Reveal direction='left' delay={150}>
                    <div className='cardBemVindo'>
                        <h1 className='tituloBemVindo'>Seja bem vindo ao NextHire</h1>
                        <h2 className='subtituloBemVindo'>Seu sistema para criação de vagas e avaliação de candidatos</h2>
                    </div>
                </Reveal>
            </aside>

            {/* Modal de configuração inicial para Administrador */}
            {modalAdmAberto && (
                <div
                    className='fixed inset-0 z-50 flex items-center justify-center bg-blue-950/40 backdrop-blur-[3px] p-4'
                    onClick={handleRecusarCadastroEmpresa}
                >
                    <div
                        className='card w-full max-w-md p-6 sm:p-8 flex flex-col gap-5 bg-white rounded-2xl border border-blue-950/15 shadow-xl'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='relative flex items-center justify-center'>
                            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950/10 text-blue-950'>
                                <Building2 size={24} />
                            </div>
                            <button
                                type='button'
                                onClick={handleRecusarCadastroEmpresa}
                                aria-label='Fechar modal'
                                className='absolute right-0 top-0 text-blue-950/70 hover:text-blue-950 cursor-pointer'
                            >
                                <X className='w-5 h-5' />
                            </button>
                        </div>

                        <div className='flex flex-col gap-2 text-center'>
                            <h3 className='titulo text-2xl'>Configuração da Empresa</h3>
                            <p className='font-(family-name:--font-jost) text-base text-blue-950/80 leading-relaxed'>
                                Você gostaria de cadastrar as empresas, setores e áreas agora?
                            </p>
                        </div>

                        <div className='flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2'>
                            <button
                                type='button'
                                onClick={handleRecusarCadastroEmpresa}
                                className='botaoClaro w-full sm:w-auto cursor-pointer'
                            >
                                Agora não
                            </button>
                            <button
                                type='button'
                                onClick={handleConfirmarCadastroEmpresa}
                                className='botaoEscuro w-full sm:w-auto cursor-pointer'
                            >
                                Sim, cadastrar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}