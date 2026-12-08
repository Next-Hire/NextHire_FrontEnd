'use client';

import { useRouter } from "next/navigation";
import { BookmarkX, BriefcaseBusiness, Check, FilePenLine, MapPin, MoveRight } from "lucide-react";
import "./cardVaga.css";
import RedirecionamentoQuestionario from "../redirecionamentoQuestionario/redirecionamento";
import { VagaRecebida } from "@/@types/vaga";

interface CardVagaProps {
    vagaRecebida?: VagaRecebida;
    modoMinhasVagas?: boolean;
    modoSalvas?: boolean;
    questionarioRespondido?: boolean;
    candidatado?: boolean;
    salva?: boolean;
    salvando?: boolean;
    onSalvar?: () => void | boolean | Promise<void | boolean>;
    onRemoverSalva?: () => void | boolean | Promise<void | boolean>;
}

function formatarData(data?: Date | string | null) {
    if (!data) return "A definir";

    const dataConvertida = new Date(data);

    if (Number.isNaN(dataConvertida.getTime())) return String(data);

    return dataConvertida.toLocaleDateString("pt-BR");
}

export default function CardVagaCandidato({
    vagaRecebida,
    modoMinhasVagas = false,
    modoSalvas = false,
    questionarioRespondido = false,
    candidatado = false,
    salva = false,
    salvando = false,
    onSalvar,
    onRemoverSalva,
}: CardVagaProps) {

    const router = useRouter();

    if (!vagaRecebida) return null;

    const irParaVaga = () => {
        router.push(`/vaga/${vagaRecebida.vagaId}`);
    };

    const irParaQuestionario = () => {
        router.push(`/questionario/${vagaRecebida.vagaId}`);
    };

    const local = vagaRecebida.localEndereco || vagaRecebida.nomeSetor || "Local a definir";
    const modalidade = vagaRecebida.modeloTrabalho || "Modelo a definir";
    const regime = vagaRecebida.regimeContratual || vagaRecebida.tipoVaga || "Regime a definir";

    return (
        <article
            className='w-full bg-white rounded-lg shadow-md flex flex-col justify-between gap-5 sm:gap-6'
        >
            <div className="flex items-start justify-between gap-3 mx-4 sm:mx-6 mt-5 sm:mt-6">
                <h4 className="font-semibold text-xl sm:text-2xl text-blue-950 min-w-0 wrap-break-word font-(family-name:--font-instrument-sans)">
                    {vagaRecebida.titulo}
                </h4>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6">
                <div className="font-semibold flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-10 text-sm sm:text-base text-blue-950/90 font-(family-name:--font-jost) mx-4 sm:mx-6">
                    <span className="flex flex-row items-center gap-1.5">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> <p className="font-medium">{local}</p>
                    </span>
                    <span className="flex flex-row items-center gap-1.5">
                        <BriefcaseBusiness className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> <p className="font-medium">{modalidade}</p>
                    </span>
                    <span className="flex flex-row items-center gap-1.5">
                        <FilePenLine className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> <p className="font-medium">{regime}</p>
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center px-4 sm:px-6 justify-between w-full">
                    {modoSalvas ? (
                        <button
                            type="button"
                            onClick={() => onRemoverSalva?.()}
                            disabled={salvando}
                            className="flex items-center gap-1.5 text-sm sm:text-base font-medium text-red-700 underline underline-offset-4 hover:opacity-75 cursor-pointer font-(family-name:--font-jost) w-fit disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <BookmarkX className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                            <span>Remover dos salvos</span>
                        </button>
                    ) : modoMinhasVagas ? (
                        questionarioRespondido ? (
                            <span className="flex items-center gap-2 text-sm sm:text-base font-medium text-emerald-700 font-(family-name:--font-jost)">
                                <Check className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                                <span>Questionário respondido</span>
                            </span>
                        ) : (
                            <button
                                type="button"
                                onClick={irParaQuestionario}
                                className="flex items-center gap-1.5 text-sm sm:text-base font-medium text-blue-950 underline underline-offset-4 hover:opacity-75 cursor-pointer font-(family-name:--font-jost) w-fit"
                            >
                                <span>Responder questionário</span>
                                <MoveRight className="w-4 h-4 shrink-0" />
                            </button>
                        )
                    ) : candidatado ? (
                        <span className="flex items-center gap-2 text-sm sm:text-base font-medium text-emerald-700 font-(family-name:--font-jost)">
                            <Check className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                            <span>Candidatura enviada</span>
                        </span>
                    ) : (
                        <RedirecionamentoQuestionario
                            vagaId={vagaRecebida.vagaId}
                            salva={salva}
                            salvando={salvando}
                            onSalvar={onSalvar}
                        />
                    )}
                    <button type="button" className='botaoEscuro w-full! sm:w-auto! cursor-pointer' onClick={irParaVaga}>Detalhe da vaga</button>
                </div>
                <div className='flex justify-center items-center bg-blue-500/15 rounded-b-md p-2'>
                    <p className="text-sm sm:text-base font-(family-name:--font-jost) font-semibold text-blue-950/90">
                        Data de fechamento: {formatarData(vagaRecebida.dataFechamento)}
                    </p>
                </div>
            </div>
        </article>
    );
}
