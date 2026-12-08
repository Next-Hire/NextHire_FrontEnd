"use client";

import { ArrowRight, Logs, Undo2 } from "lucide-react";
import "./header.css";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function HeaderCandidato() {
    const { usuario, logout } = useAuth();
    const [aberto, setAberto] = useState(false);

    return (
        <header className="headerContainer">
            <div className="rowHeader">
                <img
                    className="Logo w-15"
                    src="/imgs/logo.svg"
                    alt="Logo NextHire"
                    onClick={() => (window.location.href = "/candidato")}
                />
                <h1 className="text-white text-2xl font-semibold font-(family-name:--font-instrument-sans)">
                    Início
                </h1>
                <button className="text-white" onClick={() => setAberto(true)}>
                    <Logs className="w-8 h-8" />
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
                        className={`flex flex-col justify-between bg-white rounded-s-3xl w-[75vw] max-w-64 h-dvh p-6 sm:p-8 transition-transform duration-300 ease-out ${
                            aberto ? "translate-x-0" : "translate-x-full"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-row" onClick={() => setAberto(false)}>
                            <p className="font-(family-name:--font-jost) text-xl font-semibold text-blue-950 cursor-pointer mr-3">
                                Voltar
                            </p>
                            <Undo2 className="w-6 h-6 cursor-pointer text-blue-950" />
                        </div>

                        <div className="flex flex-col justify-around h-70">
                            <Link
                                className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950"
                                href="/candidato"
                                onClick={() => setAberto(false)}
                            >
                                Início
                            </Link>
                            <Link
                                className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950"
                                href="/minhas-vagas"
                                onClick={() => setAberto(false)}
                            >
                                Minhas vagas
                            </Link>
                            <Link
                                className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950"
                                href="/perfil"
                                onClick={() => setAberto(false)}
                            >
                                Perfil
                            </Link>
                            {!usuario && (
                                <Link
                                    className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950"
                                    href="/login"
                                    onClick={() => setAberto(false)}
                                >
                                    Login
                                </Link>
                            )}
                        </div>

                        {usuario ? (
                            <button
                                type="button"
                                className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row items-center gap-4 underline text-xl cursor-pointer"
                                onClick={() => {
                                    logout();
                                    setAberto(false);
                                }}
                            >
                                Deslogar-se
                            </button>
                        ) : (
                            <Link
                                className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row items-center gap-4 underline text-xl"
                                href="/cadastro"
                                onClick={() => setAberto(false)}
                            >
                                Cadastrar-se <ArrowRight />
                            </Link>
                        )}
                    </aside>
                </div>
            </div>
        </header>
    );
}