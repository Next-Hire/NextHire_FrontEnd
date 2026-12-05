"use client";

import Header from "@/components/headerCandidato/headerCandidato";
import './perfil.css';
import { ArrowDownToLine, FileText, UserRound } from 'lucide-react';
import { useRouter } from "next/navigation";
// import { useCurriculo } from "@/hooks/useCurriculoService"useCurriculoB2
import { useEffect } from "react";
import { useCurriculoB2 } from "@/hooks/testeServiceHooksINFO";
import { useAuth } from "@/context/AuthContext"
export default function PerfilPage() {

    const router = useRouter();
    const {
        usuario
    } = useAuth()
    const 
    {   
        // curriculoCandidato,
        //  erro,
        //   listarCurriculoPorCandidato,
        //    setCurriculoCandidato,
            setErro,
             InformacaoCandidato,
              listarCurriculoPorCandidatoViaInformacaoCandidato,
               setInformacaoCandidato
            } = useCurriculoB2()

            let usuarioId = 11
            useEffect(() => {

                listarCurriculoPorCandidatoViaInformacaoCandidato(usuarioId)
            }, [])
            useEffect(() => {
                setTimeout(() => {
                    console.log(`testeCandID: ${InformacaoCandidato?.emailCandidato}`)
                    console.log(`testeCandID: ${InformacaoCandidato?.nomeCandidato}`)
                    
                }, 5000);
            })


            
    return (
        <>
            <Header />
            <main className="containerPerfilMain">
                <div className="layoutGuide">
                    {/* Seção de usuario */}
                    <section className="card secaoUsuario">
                        <div className="userCircle">
                            <UserRound size={40} color="#162456" />
                        </div>
                        <div className="flex flex-col min-w-0">
                        <h4 className="nomeUsuario">{usuario?.nome}</h4>
                        <p className="emailUsuario">{usuario?.email}</p> 

                            {/* <h4 className="nomeUsuario">Fulano</h4>
                            <p className="emailUsuario">Fulano@gmail.com</p> */}
                        </div>
                    </section>

                    <section className="card flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <h1 className="subtituloDados">Dados Pessoais</h1>
                            <hr />
                        </div>

                        {/* Seção de informações */}
                        <div className="flex flex-col gap-10">
                            <div className='flex flex-col gap-5'>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                    <div className="flex flex-col min-w-0">
                                        <p className="info">Nome</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-words">{usuario?.nome}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Email</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-all sm:break-normal">{usuario?.email}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Telefone</p>
                                        <p className="font-(family-name:--font-jost) text-lg">{InformacaoCandidato?.telefone}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Data de Nascimento</p>
                                        <p className="font-(family-name:--font-jost) text-lg">{InformacaoCandidato?.telefone}</p> 
                                        {/* e */}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Localidade</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-words">{InformacaoCandidato?.endereco}</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="info">Resumo Profissional</p>
                                    <p className="font-(family-name:--font-jost) text-lg">{InformacaoCandidato?.resumo}</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <p className="info">Habilidades</p>
                                <div className="flex flex-wrap gap-2">
                                     {InformacaoCandidato?.habilidade.map((varAux) => 
                                    <span className="tagHabilidade">{varAux}</span>
                                )} 
                                    {/* <span className="tagHabilidade">
                                        Trabalho em equipe
                                    </span>
                                    <span className="tagHabilidade">
                                        C#
                                    </span>
                                    <span className="tagHabilidade">
                                        Sql Server
                                    </span>
                                    <span className="tagHabilidade">
                                        Comunicação
                                    </span> */}
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <p className="info">Currículo</p>
                                <div className="uploadCurriculo">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="bordaIcon">
                                            <FileText color="#ffffff" size={22} />
                                        </div>
                                        <p className="truncate">Curriculo.PDF</p>
                                    </div>
                                    <ArrowDownToLine color="#162456" size={20} className="shrink-0" />
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => router.push("/editar-perfil")}
                            className="botaoEscuro w-full sm:w-[30%] cursor-pointer"
                        >
                            Editar
                        </button>
                    </div>

                </div>
            </main>
        </>
    );
}