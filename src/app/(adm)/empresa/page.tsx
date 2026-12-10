"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import GhostFibers from "@/components/reactbits/GhostFibers";
import Reveal from "@/components/Reveal";
import { useEmpresa } from "@/hooks/useEmpresaService";
import "../..//cadastro/cadastro.css"; // ajuste o caminho para o seu cadastro.css, se estiver em outra pasta

export default function CadastroEmpresaPage() {
  const router = useRouter();
  const [nome, setNome] = useState("");

  const {
    cadastrarEmpresa,
    carregando,
    erro,
    mensagemSucesso,
    limparMensagens,
  } = useEmpresa();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const resultado = await cadastrarEmpresa({ nome });

    if (resultado) {
      setNome("");
    }
  }

  return (
    <main className="cadastroPage">
      <div className="fixed inset-0 -z-10">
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

      <section className="containerForm">
        <Reveal
          delay={0}
          className="w-full flex flex-col items-center gap-3 lg:gap-4"
        >
          <h1 className="titulo text-center place-self-center w-full">
            Cadastro de Empresa
          </h1>

          <form className="formularioCadastro" onSubmit={handleSubmit}>
            <div className="campoFormulario">
              <label className="label" htmlFor="nomeEmpresa">
                Nome da Empresa:
              </label>
              <input
                className="input"
                type="text"
                id="nomeEmpresa"
                name="nomeEmpresa"
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  if (erro || mensagemSucesso) limparMensagens();
                }}
                placeholder="Digite o nome da empresa"
                disabled={carregando}
                required
              />
            </div>

            {erro && (
              <p className="text-center text-sm font-semibold text-red-700 font-(family-name:--font-jost)">
                {erro}
              </p>
            )}

            {mensagemSucesso && (
              <p className="text-center text-sm font-semibold text-green-700 font-(family-name:--font-jost)">
                {mensagemSucesso}
              </p>
            )}

            <div className="acoesFormulario">
              <button
                className="botaoEscuro disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={carregando}
              >
                {carregando ? "Cadastrando..." : "Cadastrar Empresa"}
              </button>

              <button
                type="button"
                onClick={() => router.back()}
                className="text-center font-(family-name:--font-jost) text-blue-950 my-4 font-semibold underline cursor-pointer bg-transparent border-0"
              >
                Voltar
              </button>
            </div>
          </form>
        </Reveal>
      </section>

      <aside className="containerBemVindo">
        <Reveal direction="left" delay={150}>
          <div className="cardBemVindo">
            <h1 className="tituloBemVindo">Seja bem vindo ao NextHire</h1>
            <h2 className="subtituloBemVindo">
              Seu sistema para criação de vagas e avaliação de candidatos
            </h2>
          </div>
        </Reveal>
      </aside>
    </main>
  );
}
