"use client";

import { useState } from "react";
import {
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    Clock3,
    FileText,
    MapPin,
    Wallet,
    X,
} from "lucide-react";
import type { VagaHomeDTO } from "@/@types/vaga";
import "./cardVagaCandidato.css";

interface CardVagaProps {
    vaga: VagaHomeDTO;
}

function formatarModeloTrabalho(modelo: string) {
    const modelos: Record<string, string> = {
        hibrido: "Híbrido",
        presencial: "Presencial",
        remoto: "Remoto",
    };

    return modelos[modelo?.toLowerCase()] ?? modelo ?? "Modelo não informado";
}

function formatarTipoVaga(tipo: string) {
    const tipos: Record<string, string> = {
        novafuncao: "Nova função",
        nova_funcao: "Nova função",
        substituicao: "Substituição",
        expansaoequipe: "Expansão de equipe",
        expansao_equipe: "Expansão de equipe",
    };

    return tipos[tipo?.replaceAll("_", "").toLowerCase()] ??
        tipos[tipo?.toLowerCase()] ?? tipo ?? "Não informado";
}

function formatarData(data: string) {
    if (!data) return "Não informada";

    const dataLocal = new Date(`${data.slice(0, 10)}T00:00:00`);
    if (Number.isNaN(dataLocal.getTime())) return data;

    return new Intl.DateTimeFormat("pt-BR").format(dataLocal);
}

function formatarSalario(valor: number) {
    if (!Number.isFinite(valor) || valor <= 0) return "A combinar";

    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 2,
    }).format(valor);
}

export default function CardVaga({ vaga }: CardVagaProps) {
    const [detalheAberto, setDetalheAberto] = useState(false);
    const habilidades = Array.isArray(vaga.habilidades) ? vaga.habilidades : [];
    const local = vaga.localEndereco?.trim() || "Local não informado";
    const escala = vaga.escalaTrabalho?.trim()
        ? `Escala ${vaga.escalaTrabalho}`
        : "Escala não informada";

    return (
        <>
            <article className="cardVaga">
                <div className="flex flex-col gap-1">
                    <h3 className="cardVagaTitulo">{vaga.titulo || "Oportunidade disponível"}</h3>
                    <p className="flex items-center gap-2 text-sm font-medium text-blue-950/75">
                        <Building2 size={17} aria-hidden="true" />
                        {vaga.nomeEmpresa || "Empresa não informada"}
                    </p>
                </div>

                <div className="cardVagaMetadados">
                    <span title={local}>
                        <MapPin size={20} aria-hidden="true" />
                        <span>{local}</span>
                    </span>
                    <span>
                        <BriefcaseBusiness size={20} aria-hidden="true" />
                        <span>{formatarModeloTrabalho(vaga.modeloTrabalho)}</span>
                    </span>
                    <span>
                        <CalendarDays size={20} aria-hidden="true" />
                        <span>{vaga.escalaTrabalho || "Escala não informada"}</span>
                    </span>
                </div>

                <div className="flex justify-end">
                    <button
                        type="button"
                        className="botaoEscuro cardVagaBotao"
                        onClick={() => setDetalheAberto(true)}
                    >
                        Detalhe da vaga
                    </button>
                </div>
            </article>

            {detalheAberto && (
                <div
                    className="cardVagaOverlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setDetalheAberto(false);
                    }}
                >
                    <section
                        className="cardVagaModal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`vaga-titulo-${vaga.vagaId}`}
                    >
                        <header className="flex items-start justify-between gap-4 border-b border-blue-950/10 pb-4">
                            <div>
                                <p className="text-sm font-semibold text-blue-700">Detalhes da oportunidade</p>
                                <h2
                                    id={`vaga-titulo-${vaga.vagaId}`}
                                    className="mt-1 text-2xl font-bold text-blue-950"
                                >
                                    {vaga.titulo}
                                </h2>
                                <p className="mt-1 flex items-center gap-2 text-blue-950/75">
                                    <Building2 size={17} aria-hidden="true" />
                                    {vaga.nomeEmpresa || "Empresa não informada"}
                                </p>
                            </div>
                            <button
                                type="button"
                                className="rounded-full p-2 text-blue-950 hover:bg-blue-50"
                                aria-label="Fechar detalhes da vaga"
                                onClick={() => setDetalheAberto(false)}
                            >
                                <X size={22} />
                            </button>
                        </header>

                        <div className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-2">
                            <div className="cardVagaInfo">
                                <MapPin size={19} />
                                <div>
                                    <p>Local</p>
                                    <strong>{local}</strong>
                                </div>
                            </div>
                            <div className="cardVagaInfo">
                                <BriefcaseBusiness size={19} />
                                <div>
                                    <p>Modelo de trabalho</p>
                                    <strong>{formatarModeloTrabalho(vaga.modeloTrabalho)}</strong>
                                </div>
                            </div>
                            <div className="cardVagaInfo">
                                <Clock3 size={19} />
                                <div>
                                    <p>Escala</p>
                                    <strong>{escala}</strong>
                                </div>
                            </div>
                            <div className="cardVagaInfo">
                                <Wallet size={19} />
                                <div>
                                    <p>Remuneração</p>
                                    <strong>{formatarSalario(Number(vaga.remuneracao))}</strong>
                                </div>
                            </div>
                            <div className="cardVagaInfo">
                                <Building2 size={19} />
                                <div>
                                    <p>Área / setor</p>
                                    <strong>{[vaga.nomeArea, vaga.nomeSetor].filter(Boolean).join(" / ") || "Não informado"}</strong>
                                </div>
                            </div>
                            <div className="cardVagaInfo">
                                <CalendarDays size={19} />
                                <div>
                                    <p>Inscrições até</p>
                                    <strong>{formatarData(vaga.dataFechamento)}</strong>
                                </div>
                            </div>
                            <div className="cardVagaInfo">
                                <FileText size={19} />
                                <div>
                                    <p>Tipo da oportunidade</p>
                                    <strong>{formatarTipoVaga(vaga.tipoVaga)}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-blue-950/10 pt-4">
                            <h3 className="font-semibold text-blue-950">Descrição da vaga</h3>
                            <p className="mt-2 whitespace-pre-wrap leading-relaxed text-blue-950/80">
                                {vaga.descricao || "Descrição não informada."}
                            </p>
                        </div>

                        {habilidades.length > 0 && (
                            <div className="mt-5">
                                <h3 className="font-semibold text-blue-950">Habilidades desejadas</h3>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {habilidades.map((habilidade, index) => (
                                        <span key={`${habilidade}-${index}`} className="cardVagaHabilidade">
                                            {habilidade}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-6 flex justify-end">
                            <button
                                type="button"
                                className="botaoEscuro"
                                onClick={() => setDetalheAberto(false)}
                            >
                                Fechar
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}