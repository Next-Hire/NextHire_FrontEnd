'use client';

import CardRanking from '../cardRanking/cardRanking';
import './cardCandidato.css';


export default function CardCandidato() {

    return (
        <main className=''>
            <section className="card flex flex-col gap-5 w-full min-h-0 lg:h-0 lg:min-h-full lg:overflow-hidden">
                <div className="flex flex-col gap-1 ">
                    <h2 className="text-2xl text-blue-950 font-bold font-(family-name:--font-instrument-sans) flex gap-2 items-center">
                        Ranking
                        <span className="font-medium text-xl text-blue-950">
                            (25 candidatos)
                        </span>
                    </h2>
                    <p className="text-base font-medium text-gray-600 font-(family-name:--font-jost)">
                        Ordenado por compatibilidade com a vaga
                    </p>
                </div>

                <div className="flex flex-col gap-3 min-h-0 lg:overflow-y-auto lg:flex-1 pr-1">
                    <CardRanking

                    />

                </div>
            </section>
        </main>
    );
}