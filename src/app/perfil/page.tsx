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
                        <div className="flex flex-col min-w-0">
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
                        <div className="flex flex-col gap-10">
                            <div className='flex flex-col gap-5'>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                    <div className="flex flex-col min-w-0">
                                        <p className="info">Nome</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-words">Fulano da Silva</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Email</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-all sm:break-normal">Fulano@gmail.com</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Telefone</p>
                                        <p className="font-(family-name:--font-jost) text-lg">(11) 99999-9999</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Data de Nascimento</p>
                                        <p className="font-(family-name:--font-jost) text-lg">01/ 01/ 2000</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Localidade</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-words">São Paulo</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Idiomas</p>
                                        <p className="font-(family-name:--font-jost) text-lg break-words">Português, inglês</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="info">Resumo Profissional</p>
                                    <p className="font-(family-name:--font-jost) text-lg">Desenvolvedor Back-end Pleno com 4 anos de experiência sólida em Java, Spring Boot e arquitetura de
                                        microserviços. Liderei a refatoração de uma API crítica, o que reduziu o tempo de resposta do servidor em 30%.
                                        Objetivo contribuir com código limpo e soluções escaláveis.</p>
                                </div>
                                <div className="min-w-0">
                                    <p className="info">Formação acadêmica</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                        <div>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">Técnico em desenvolvimentos de Sistemas</p>
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500 break-words">Senai Paulo Antonio Skaf</p>
                                            <p className="font-(family-name:--font-jost) text-sm text-gray-500 font-medium">01/2025 - 12/2026</p>
                                        </div>
                                        <div>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">Técnico em desenvolvimentos de Sistemas</p>
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500 break-words">Senai Paulo Antonio Skaf</p>
                                            <p className="font-(family-name:--font-jost) text-sm text-gray-500 font-medium">01/2025 - 12/2026</p>
                                        </div>
                                        <div>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">Técnico em desenvolvimentos de Sistemas</p>
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500 break-words">Senai Paulo Antonio Skaf</p>
                                            <p className="font-(family-name:--font-jost) text-sm text-gray-500 font-medium">01/2025 - 12/2026</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="min-w-0">
                                    <p className="info">Contatos</p>
                                    <p className="font-(family-name:--font-jost) text-lg break-words">LinkedIn - www.linkedin.com/in/mayara-almeida-9b48052b8</p>
                                    <p className="font-(family-name:--font-jost) text-lg break-words">GitHub - https://github.com/Mayara-Almeida</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <p className="info">Habilidades</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="tagHabilidade">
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
                                    </span>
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