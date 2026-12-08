'use client';

import { ArrowRight, CircleX, Logs, Undo2 } from "lucide-react";
import "./header.css";

import { useState } from 'react';
import Link from "next/link";


export default function HeaderCandidato() {
    const [aberto, setAberto] = useState(false);

    return (
        <header className='headerContainer'>
            <div className='rowHeader'>
                <img className='Logo w-15' src="/imgs/logoCandidato.svg" alt="Logo NextHire" onClick={() => window.location.href = '/candidato'} />
                <h1 className="text-white text-2xl font-semibold font-(family-name:--font-instrument-sans)">Início</h1>
                <button className='text-white'
                    onClick={() => setAberto(true)}>
                    <Logs className="w-8 h-8" />
                </button>

                <div
                    className={`sobreposicaoPerfilRH ${aberto
                        ? 'opacity-100 visible pointer-events-auto'
                        : 'opacity-0 invisible pointer-events-none'
                        }`}
                    onClick={() => setAberto(false)}
                    aria-hidden={!aberto}
                >
                    <aside
                        className={`flex flex-col justify-between bg-white rounded-s-3xl w-[75vw] max-w-64 h-dvh p-6 sm:p-8 transition-transform duration-300 ease-out ${aberto ? 'translate-x-0' : 'translate-x-full'
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-row" onClick={() => setAberto(false)}>

                            <p className="font-(family-name:--font-jost) text-xl font-semibold text-blue-950 cursor-pointer mr-3">
                                Voltar                            </p>
                            <Undo2 className="w-6 h-6 cursor-pointer text-blue-950" />
                        </div>
                        <div className="flex flex-col justify-around h-70">
                            <Link href="/candidato"><h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">Início</h2></Link>
                            <Link href="/minhas-vagas"><h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">Minhas vagas</h2></Link>
                            <Link href="/perfil"><h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">Perfil</h2></Link>
                            <Link href="/login"><h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">Login</h2></Link>
                        </div>
                        <a className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row gap-1 underline text-xl items-center" href="/login">Sair <ArrowRight /></a>
                    </aside>
                </div>
            </div>
        </header>
    );
}
