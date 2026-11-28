'use client';
import GhostFibers from '@/components/GhostFibers';
import './cadastro.css';

export default function CadastroPage() {
    return (
        <main className='cadastroPage'>
            <div className='fixed inset-0 -z-10'>
                <GhostFibers
                    glowColor="#c4d0e7"
                    layers={3}
                    twist={0.85}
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
                    scale={0.85}
                    rotation={19}
                    perspective={0.67}
                    density={1.65}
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
                <h1 className='tituloCadastro'>Cadastro</h1>
                <form className='formularioCadastro'>
                    <div className='flex flex-col justify-between h-18'>
                        <label className='label' htmlFor='nome'>Nome:</label>
                        <input className='input' type='text' id='nome' name='nome' placeholder='Seu nome aqui' />
                    </div>

                    <div className='flex flex-col justify-between h-18'>
                        <label className='label' htmlFor='email'>Email:</label>
                        <input className='input' type='email' id='email' name='email' placeholder='emailfuncionario@vortex.com' />
                    </div>

                    <div className='flex flex-col justify-between h-18'>
                        <label className='label' htmlFor='senha'>Senha:</label>
                        <input className='input' type='password' id='senha' name='senha' placeholder='Digite a senha' />
                    </div>

                    <div className='flex flex-col justify-between h-18'>
                        <label className='label' htmlFor='confirmarSenha'>Confirmar Senha:</label>
                        <input className='input' type='password' id='confirmarSenha' name='confirmarSenha' placeholder='Insira novamente a senha' />
                    </div>
                    <div className='flex flex-col gap-3 mt-5'>
                        <button className='botaoEscuro' type='submit'>Cadastrar</button>
                        <a href='/home' className='linkAdministrador'>Entrar no sistema como administrador</a>
                    </div>
                </form>
            </section>

            <aside className='flex flex-col justify-center items-center text-center'>
                <div className='flex flex-col justify-center items-center w-100 h-120 backdropblur-sm backdrop-blur-lg rounded-lg border-1 border-gray/50'>
                    <h1 className='tituloBemVindo'>Seja bem vindo ao NextHire</h1>
                    <h2 className='subtituloBemVindo'>Seu sistema para criação de vagas e avaliação de candidatos</h2>
                </div>
            </aside>
        </main>
    );
}