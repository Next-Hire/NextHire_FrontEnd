'use client';

import { ArrowRight, CircleX, //Link 

} from "lucide-react";
import "./perfilrh.css";
import { useState } from 'react';
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

type propsPerfil = {
    isCandidato?: boolean
}
export default function PerfilRh({isCandidato}: propsPerfil) {
    const [aberto, setAberto] = useState(false);
    var router = useRouter()
    type tipoUsuario = "rh" | "gr"

    const {usuario, logout} = useAuth()
    
const ehCandidato = isCandidato ?? usuario?.empresaId == null;

    const siglaUsuario = ehCandidato
        ? (usuario?.nome?.slice(0, 2).toLowerCase() ?? "cd")
        : usuario?.tipoUsuario === "gestor"
          ? "gr"
          : "rh";    
        console.log(`teste: ${usuario?.nome}`)
        return (


        <div>

            <button className='circleUser cursor-pointer'
                onClick={() => setAberto(true)}
            >
                <p>{siglaUsuario}</p>
            </button>

            <div
                className={`sobreposicaoPerfilRH ${
                    aberto
                        ? 'opacity-100 visible pointer-events-auto'
                        : 'opacity-0 invisible pointer-events-none'
                }`}
                onClick={() => setAberto(false)}
                aria-hidden={!aberto}
            >
                <aside
                    className={`flex flex-col justify-between bg-white rounded-s-3xl w-120 h-182 p-8 pb-40 transition-transform duration-300 ease-out ${
                        aberto ? 'translate-x-0' : 'translate-x-full'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex flex-row">

                        <h1 className="titulo">
                            {usuario?.nome}
                        </h1>
                        <CircleX className="w-15 h-15 cursor-pointer text-blue-950" onClick={() => setAberto(false)} />
                    </div>
                    <div className="flex flex-col justify-around h-70">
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
                            <h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">Email:</h2>
                            <p className="font-(family-name:--font-jost) text-xl font-medium">
                                {usuario?.email ?? "kaue@gmail.com"}
                            </p>
                        </div>
{/* 
                        <div>
                            <h2 className="font-(family-name:--font-instrument-sans) text-2xl font-bold text-blue-950">Telefone:</h2>
                            <p className="font-(family-name:--font-jost) text-xl font-medium">{usuario?.telefone || "(00) 00000-0000"}</p>
                        </div> */}
                    </div>
                    <Link className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row items-center gap-4 underline text-xl cursor-pointer transition-colors duration-200 hover:text-blue-700" href="/alterar-senha">Alterar senha<ArrowRight /></Link>
                    <button className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row items-center gap-4 underline text-xl cursor-pointer transition-colors duration-200 hover:text-blue-700"  onClick={logout}>Sair<ArrowRight /></button>
                </aside>


                {/* css antigo:
                 <Link className="text-blue-950 font-bold font-(family-name:--font-jost) flex flex-row gap-4 underline text-xl" href="/alterar-senha">Alterar senha<ArrowRight /></Link>
                 Link
                */}
            </div>
        </div>
    );
}
