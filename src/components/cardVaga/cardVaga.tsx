'use client';

import { BriefcaseBusiness, FilePenLine, MapPin, MoveRight } from "lucide-react";
import "./cardVaga.css";
import RedirecionamentoQuestionario from "../redirecionamentoQuestionario/redirecionamento";



export default function CardVaga() {

    return (

        <article
            className='w-full bg-white rounded-lg shadow-md flex flex-col justify-between gap-5 sm:gap-6'
        >
            <div className="flex items-start justify-between gap-3 mx-4 sm:mx-6 mt-5 sm:mt-6">
                <h4 className="font-semibold text-xl sm:text-2xl text-blue-950 min-w-0 wrap-break-word font-(family-name:--font-instrument-sans)">
                    Desenvolvedor Full-Stack
                </h4>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6">
                <div className="font-semibold flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-10 text-sm sm:text-base text-blue-950/90 font-(family-name:--font-jost) mx-4 sm:mx-6">
                    <span className="flex flex-row items-center gap-1.5">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> <p className="font-medium">São Paulo, SP</p>
                    </span>
                    <span className="flex flex-row items-center gap-1.5">
                        <BriefcaseBusiness className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> <p className="font-medium">Híbrido</p>
                    </span>
                    <span className="flex flex-row items-center gap-1.5">
                        <FilePenLine className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> <p className="font-medium">CLT</p>
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center px-4 sm:px-6 justify-between w-full">
                    <RedirecionamentoQuestionario />
                    <button type="button" className='botaoEscuro w-full! sm:w-auto! cursor-pointer'>Detalhe da vaga</button>
                </div>
                <div className='flex justify-center items-center bg-blue-500/15 rounded-b-md p-2'><p className="text-sm sm:text-base font-(family-name:--font-jost) font-semibold text-blue-950/90">Data de fechamento: 00/00/0000</p></div>
            </div>
        </article>
    );
}

