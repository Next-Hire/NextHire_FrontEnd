"use client";
import LightRays from "@/components/reactbits/LightRays";
import Header from "@/components/header/header";
import CardVaga from "@/components/cardVaga/cardVagaCandidato";
import { Rocket, UserRoundCheck } from "lucide-react";
import "./home.css";
import { useHomeCandidato } from "@/hooks/useHomeCandidato";

export default function HomeCandidatoPage() {

    const {
        vagasExibidas,
        quantidadeVagas,
        quantidadeSetores,
        quantidadeCandidatos,
        carregandoVagas,
        falhaVagas
    } = useHomeCandidato();

    const formatarNumero = (valor: number | null) =>
        valor === null
            ? "—"
            : new Intl.NumberFormat("pt-BR").format(valor);

    return (
        <main className="flex flex-col">
            <Header />

            <div className="fixed inset-0 -z-10" aria-hidden="true">
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#063ed4"
                    raysSpeed={1}
                    lightSpread={0.38}
                    rayLength={3}
                    glow={0.6}
                    haze={0.25}
                    followMouse
                    mouseInfluence={0.1}
                    rayDensity={1}
                    tilt={0}
                    raySharpness={0.35}
                    atmosphere={1}
                    intensity={1}
                    fadeDistance={1}
                    saturation={0.75}
                    noiseAmount={0}
                    distortion={0}
                    pulsating={false}
                    cursorShadow
                    clickPulse
                    intro
                    lightMode
                />
            </div>

            <section className="flex min-h-[90vh] flex-col items-center justify-center">
                <div className="flex w-[85%] flex-col items-start gap-8">
                    <h1 className="w-full max-w-3xl text-5xl font-semibold text-blue-950 sm:text-6xl font-(family-name:--font-instrument-sans)">
                        Encontre sua próxima vaga com o NextHire
                    </h1>
                    <h2 className="w-full max-w-2xl text-xl font-semibold text-blue-950 sm:text-2xl">
                        Conectamos você a oportunidades para continuar desenvolvendo seu potencial.
                    </h2>
                    <button
                        type="button"
                        className="botaoEscuro"
                        onClick={() => document.getElementById("vagas-recomendadas")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        Confira nossas vagas
                    </button>
                </div>
            </section>

            <section className="flex min-h-[100vh] w-full flex-col items-center justify-center px-4 py-14 sm:px-6">
                <div className="flex w-full max-w-6xl flex-col items-start gap-8 lg:w-[85%]">
                    <h2 className="titulo text-3xl">As portas estão sempre abertas para a inovação</h2>

                    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="card my-0! flex flex-col justify-between gap-4 border border-blue-950/10 p-6! transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8!">
                            <div className="flex items-center gap-4">
                                <div className="flex shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#0A39B8] to-indigo-500 p-3.5 shadow-md">
                                    <Rocket className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-blue-950 sm:text-2xl font-(family-name:--font-instrument-sans)">
                                    Vagas atualizadas
                                </h3>
                            </div>
                            <p className="text-base font-medium leading-relaxed text-blue-950/80 sm:text-lg font-(family-name:--font-jost)">
                                Consulte oportunidades abertas e acompanhe as novas possibilidades.
                            </p>
                        </div>

                        <div className="card my-0! flex flex-col justify-between gap-4 border border-blue-950/10 p-6! transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8!">
                            <div className="flex items-center gap-4">
                                <div className="flex shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#0A39B8] to-indigo-500 p-3.5 shadow-md">
                                    <UserRoundCheck className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-blue-950 sm:text-2xl font-(family-name:--font-instrument-sans)">
                                    Acompanhe suas candidaturas
                                </h3>
                            </div>
                            <p className="text-base font-medium leading-relaxed text-blue-950/80 sm:text-lg font-(family-name:--font-jost)">
                                Encontre oportunidades e acompanhe seu processo seletivo em um só lugar.
                            </p>
                        </div>
                    </div>

                    <div className="homeStatsCard">
                        <img
                            src="/imgs/imgHome.png"
                            alt="Pessoas em uma entrevista de emprego"
                            className="h-32 w-32 rounded-full object-cover shadow-md"
                        />
                        <div className="homeStatsGrid">
                            <div className="homeStatItem">
                                <span className="homeStatValue">{carregandoVagas || falhaVagas ? "—" : formatarNumero(quantidadeVagas)}</span>
                                <p className="homeStatLabel">Vagas abertas</p>
                            </div>
                            <div className="homeStatItem">
                                <span className="homeStatValue">{carregandoVagas || falhaVagas ? "—" : formatarNumero(quantidadeSetores)}</span>
                                <p className="homeStatLabel">Setores para contratação</p>
                            </div>
                            <div className="homeStatItem">
                                <span className="homeStatValue">{formatarNumero(quantidadeCandidatos)}</span>
                                <p className="homeStatLabel">Candidatos cadastrados</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="vagas-recomendadas"
                className="mx-auto min-h-[70vh] w-[90%] max-w-6xl self-center pb-20 pt-10"
            >
                <h2 className="titulo text-3xl">Vagas para seu perfil</h2>
                <p className="mt-1 text-lg text-blue-950 sm:text-xl font-(family-name:--font-jost)">
                    Confira as oportunidades abertas e encontre a que combina com seu perfil.
                </p>

                {carregandoVagas ? (
                    <p className="mt-8 text-blue-950/70">Carregando vagas abertas...</p>
                ) : falhaVagas ? (
                    <div className="mt-6 rounded-xl border border-blue-950/10 bg-white p-6 text-blue-950 shadow-sm">
                        Não foi possível carregar as vagas. Verifique a conexão com o servidor e atualize a página.
                    </div>
                ) : vagasExibidas.length > 0 ? (
                    <div className="mt-6 grid w-full grid-cols-1 gap-6 md:grid-cols-2">
                        {vagasExibidas.map((vaga) => (
                            <CardVaga key={vaga.vagaId} vaga={vaga} />
                        ))}
                    </div>
                ) : (
                    <div className="mt-6 rounded-xl border border-blue-950/10 bg-white p-6 text-blue-950 shadow-sm">
                        Nenhuma vaga aberta foi encontrada no momento.
                    </div>
                )}
            </section>
        </main>
    );
}