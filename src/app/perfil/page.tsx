"use client";

import Header from "@/components/header/header";
import './perfil.css';
import { ArrowDownToLine, FileText, UserRound } from 'lucide-react';
import { useRouter } from "next/navigation";

export default function PerfilPage() {

    const router = useRouter();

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
                        <div className="flex flex-col">
                            <h4 className="nomeUsuario">Fulano</h4>
                            <p className="emailUsuario">Fulano@gmail.com</p>
                        </div>
                    </section>

                    <section className="card flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <h1 className="subtituloDados">Dados Pessoais</h1>
                            <hr />
                        </div>

                        {/* Seção de informações */}
                        <div className="grid grid-cols-2 gap-5">
                            <div className="flex flex-col">
                                <p className="info">Nome</p>
                                <p className="font-(family-name:--font-jost)">Fulano da Silva</p>
                            </div>
                            <div>
                                <p className="info">Email</p>
                                <p className="font-(family-name:--font-jost)">Fulano@gmail.com</p>
                            </div>
                            <div>
                                <p className="info">Telefone</p>
                                <p className="font-(family-name:--font-jost)">(11) 99999-9999</p>
                            </div>
                            <div>
                                <p className="info">Data de Nascimento</p>
                                <p className="font-(family-name:--font-jost)">01/ 01/ 2000</p>
                            </div>
                            <div>
                                <p className="info">Localidade</p>
                                <p className="font-(family-name:--font-jost)">São Paulo</p>
                            </div>
                        </div>
                        <div>
                            <p className="info">Resumo Profissional</p>
                            <p className="font-(family-name:--font-jost)">Desenvolvedor Back-end Pleno com 4 anos de experiência sólida em Java, Spring Boot e arquitetura de
                                microserviços. Liderei a refatoração de uma API crítica, o que reduziu o tempo de resposta do servidor em 30%.
                                Objetivo contribuir com código limpo e soluções escaláveis.</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className="info">Habilidades</p>
                            <div className="flex gap-2">
                                <span className="bg-blue-950 text-white px-3 rounded-md font-(family-name:--font-jost) text-sm flex flex-row items-center gap-2 py-1 w-fit">
                                    Trabalho em equipe
                                </span>
                                <span className="bg-blue-950 text-white px-3 rounded-md font-(family-name:--font-jost) text-sm flex flex-row items-center gap-2 py-1 w-fit">
                                    C#
                                </span>
                                <span className="bg-blue-950 text-white px-3 rounded-md font-(family-name:--font-jost) text-sm flex flex-row items-center gap-2 py-1 w-fit">
                                    Sql Server
                                </span>
                                <span className="bg-blue-950 text-white px-3 rounded-md font-(family-name:--font-jost) text-sm flex flex-row items-center gap-2 py-1 w-fit">
                                    Comunicação
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className="info">Currículo</p>
                            <div className="envioCurriculo">
                                <div className="flex items-center gap-3">
                                    <div className="bordaIcon">
                                        <FileText color="#ffffff" size={22} />
                                    </div>
                                    <p className="">Curriculo.PDF</p>
                                </div>
                                <ArrowDownToLine color="#162456" size={20} />
                            </div>
                        </div>
                    </section>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => router.push("/editar-perfil")}
                            className="botaoEscuro w-[30%] cursor-pointer"
                        >
                            Editar
                        </button>
                    </div>

                </div>
            </main>
        </>
    );
}