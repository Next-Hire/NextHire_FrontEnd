'use client';
import GhostFibers from '@/components/reactbits/GhostFibers';
import './cadastro.css';
import Image from 'next/image';
import { useUsuario } from '../../hooks/useUsuarioService';


export default function CadastroPage() {
    const {
        nome,
        setNome,
        email,
        setEmail,
        senha,
        setSenha,
        confirmarSenha,
        setConfirmarSenha,
        erro,
        loading,
        cadastrarCandidato,
    } = useUsuario();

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
                <h1 className='titulo text-center place-self-center w-full'>Cadastro</h1>
                <form className='formularioCadastro' onSubmit={cadastrarCandidato}>
                    <div className='campoFormulario'>
                        <label className='label' htmlFor='nome'>Nome:</label>
                        <input className='input' type='text' id='nome' name='nome' placeholder='Seu nome aqui' value={nome} onChange={e => setNome(e.target.value)} />
                    </div>

                    <div className='campoFormulario'>
                        <label className='label' htmlFor='email'>Email:</label>
                        <input className='input' type='email' id='email' name='email' placeholder='emailfuncionario@vortex.com' value={email} onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className='campoFormulario'>
                        <label className='label' htmlFor='senha'>Senha:</label>
                        <input className='input' type='password' id='senha' name='senha' placeholder='Digite a senha'
                        value={senha} onChange={e => setSenha(e.target.value)} />
                    </div>

                    <div className='campoFormulario'>
                        <label className='label' htmlFor='confirmarSenha'>Confirmar Senha:</label>
                        <input className='input' type='password' id='confirmarSenha' name='confirmarSenha' placeholder='Insira novamente a senha' value={confirmarSenha} onChange={e => setConfirmarSenha(e.target.value)} />
                    </div>
                    <div className='acoesFormulario'>
                        <button className='botaoEscuro' type='submit'>Cadastrar</button>
                        <p className='text-center font-(family-name:--font-jost) text-blue-950 mt-4'>Cadastre-se com:</p>
                        <div className='flex flex-row gap-6 justify-center'>
                            <a className='cursor-pointer bg-white w-10 flex justify-center items-center rounded-md h-10' href="https://localhost:7232/api/v1/Autenticacao/google"><Image
                                src="https://thesvg.org/icons/google/default.svg"
                                alt="Google"
                                width={24}
                                height={24}
                            /></a>
                            <a className='cursor-pointer bg-white w-10 flex justify-center items-center rounded-md h-10'
                               href="https://localhost:7232/api/v1/Autenticacao/linkedin">  <Image
                                src="https://thesvg.org/icons/linkedin/default.svg"
                                alt="LinkedIn"
                                width={24}
                                height={24}
                            /></a>
                        </div>
                        <a href="/login" className='text-center font-(family-name:--font-jost) text-blue-950 my-4 font-semibold underline'>Já tem uma conta? Faça login</a>

                    </div>
                </form>
            </section>

            <aside className='containerBemVindo'>
                <div className='cardBemVindo'>
                    <h1 className='tituloBemVindo'>Seja bem vindo ao NextHire</h1>
                    <h2 className='subtituloBemVindo'>Seu sistema para criação de vagas e avaliação de candidatos</h2>
                </div>
            </aside>
        </main>
    );
}