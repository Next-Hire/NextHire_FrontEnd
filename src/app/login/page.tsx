"use client";

import GhostFibers from "@/components/ghostfibers/GhostFibers";
import "./login.css";
import { useAuth } from "@/context/AuthContext";
import React from "react";
// import {  } from '@/context/AuthContext';

export default function LoginPage() {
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

  function realizarLogin(e: React.FormEvent) {
    e.preventDefault();
    handleLogin();
  }

  return (
    <main className='loginPage'>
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

      <section className='containerForm '>
        <h1 className='tituloLogin'>Login</h1>
        <form className='formularioLogin' onSubmit={realizarLogin}>
          <div className='flex flex-col justify-between h-18'>
            <label className='labelLogin' htmlFor='email'>Email:</label>
            <input className='input' type='email' id='email' name='email' placeholder='emailfuncionario@vortex.com' onChange={(e) => setEmail(e.target.value)} value={email}/>
          </div>

          <div className='flex flex-col justify-between h-18'>
            <label className='labelLogin' htmlFor='senha'>Senha:</label>
            <input className='input' type='password' id='senha' name='senha' placeholder='Digite a senha' value={senha} onChange={(e) => setSenha(e.target.value)}/>
          </div>

          <div className="flex flex-col gap-3 mt-5">
            <button className="botaoLogin" type="submit">
              Entrar
            </button>
            <a className="linkAdministrador" href="/login">
              Esqueceu a senha?
            </a>
            <a href="https://localhost:7232/api/v1/Autenticacao/linkedin">
              Entrar com LinkedIn
            </a>
            <a href="https://localhost:7232/api/v1/Autenticacao/google">
              Entrar com Google
            </a>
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
