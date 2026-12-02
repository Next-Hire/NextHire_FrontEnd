'use client';

import { BriefcaseBusiness, FilePenLine, MapPin, MoveRight } from "lucide-react";
import "./cardVaga.css";



export default function CardVaga() {

    return (

        <article
            className='w-full bg-white rounded-lg p-4 shadow-md flex flex-col justify-between gap-6'
        >
            <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-2xl text-blue-950 min-w-0 wrap-break-word font-(family-name:--font-instrument-sans)">
                    Desenvolvedor Full-Stack
                </h4>
            </div>

            <div className="flex flex-col gap-4">
                <div className="font-semibold flex gap-10 flex-row text-base text-blue-950/90 space-y-1 font-(family-name:--font-jost)">
                    <span className="flex flex-row items-center gap-1">
                        <MapPin /> <p className="font-medium">São Paulo, SP</p>
                    </span>
                    <span className="flex flex-row items-center gap-1">
                        <BriefcaseBusiness /> <p className="font-medium">Híbrido</p>
                    </span>
                    <span className="flex flex-row items-center gap-1">
                        <FilePenLine /> <p className="font-medium">CLT</p>
                    </span>
                </div>

                <div className="flex gap-1 items-center self-end">
                    <button className='botaoEscuro'>Detalhe da vaga</button>
                </div>
            </div>
        </article>
    );
}

