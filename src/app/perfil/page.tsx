import Header from "@/components/header/header";
import './perfil.css';
import { ArrowDownToLine, FileText, UserRound } from 'lucide-react';

export default function PerfilPage() {
    return (
        <>
            <Header />
            <main className="containerPerfilMain">
                <div className="layoutGuide">
                    <section className="card w-full flex items-center gap-4">
                        <div className="flex items-center justify-center w-20 h-20 bg-blue-50 rounded-full text-xl text-white font-semibold border-2 border-[#D5E3F5]">
                            <UserRound size={40} color="#162456" />
                        </div>
                        <div className="flex flex-col">
                            <h4 className="text-2xl font-bold text-blue-950">Fulano</h4>
                            <p className="text-lg font-(family-name:--font-jost)">Fulano@gmail.com</p>
                        </div>
                    </section>

                    <section className="card flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-2xl font-semibold text-blue-950">Dados Pessoais</h1>
                            <hr />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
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
                        <div className="flex flex-col gap-1 ">
                            <div>
                                <p className="info">Curriculo</p>
                                <div className="bg-blue-50 rounded-lg h-15 w-[40%] border-2 border-[#D5E3F5] flex items-center  p-4 gap-3">
                                    <div className="bg-blue-950 w-fit flex p-2 rounded-lg">
                                        <FileText color="#ffffff" size={22} />
                                    </div>
                                    <p className="">Curriculo.PDF</p>
                                <ArrowDownToLine/>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}