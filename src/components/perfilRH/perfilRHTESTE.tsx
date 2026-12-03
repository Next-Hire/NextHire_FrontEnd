'use client';

import { ArrowRight, CircleX } from "lucide-react";
import "./perfilrh.css";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

type propsPerfil = {
  isCandidato?: boolean;
};

export default function PerfilRhTeste({ isCandidato }: propsPerfil) {
  const [aberto, setAberto] = useState(false);
  const { usuario, logout } = useAuth();

  const ehCandidato = isCandidato ?? usuario?.empresaId == null;

  const siglaUsuario = ehCandidato
    ? (usuario?.nome?.slice(0, 2).toLowerCase() ?? "cd")
    : usuario?.tipoUsuario === "gestor"
      ? "gr"
      : "rh";

  return (
    <div>
      <button
        className="circleUser cursor-pointer"
        onClick={() => setAberto(true)}
      >
        <p>{siglaUsuario}</p>
      </button>

      <div
        className={`sobreposicaoPerfilRH ${
          aberto
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setAberto(false)}
        aria-hidden={!aberto}
      >
        <aside
          className={`flex flex-col gap-10 bg-white rounded-s-3xl w-120 h-182 p-8 transition-transform duration-300 ease-out ${
            aberto ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Cabeçalho: nome com respiro e ícone proporcional */}
          <div className="flex items-start justify-between gap-6">
            <h1 className="titulo flex-1 leading-tight break-words">
              {usuario?.nome}
            </h1>
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar perfil"
              className="shrink-0 mt-1 text-blue-950 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <CircleX className="w-9 h-9" />
            </button>
          </div>

          {/* Campos agrupados sem altura fixa */}
          <div className="flex flex-col gap-6">
            {!ehCandidato && (
              <div>
                <h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">
                  Setor:
                </h2>
                <p className="font-(family-name:--font-jost) text-xl font-medium">
                  {usuario?.tipoUsuario === "analista_rh"
                    ? "Recursos Humanos"
                    : "Gestor"}
                </p>
              </div>
            )}

            <div>
              <h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">
                Email:
              </h2>
              <p className="font-(family-name:--font-jost) text-xl font-medium break-all">
                {usuario?.email ?? "kaue@gmail.com"}
              </p>
            </div>
          </div>

          {/* Ações agrupadas */}
          <div className="flex flex-col gap-4 pt-4 border-t border-blue-950/15">
            <Link
              className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row items-center gap-3 underline text-xl cursor-pointer transition-colors duration-200 hover:text-blue-700 w-fit"
              href="/alterar-senha"
            >
              Alterar senha
              <ArrowRight className="w-5 h-5" />
            </Link>

            <button
              type="button"
              className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row items-center gap-3 underline text-xl cursor-pointer transition-colors duration-200 hover:text-blue-700 w-fit"
              onClick={logout}
            >
              Sair
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}