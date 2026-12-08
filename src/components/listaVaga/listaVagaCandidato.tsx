import { VagaRecebida } from "@/@types/vaga";
import CardVagaCandidato from "../cardVaga/cardVagaCandidato";
import "../listaVaga/listaVaga.css"
import Reveal from "../Reveal";

interface propsListaCandidato {
    vagas: VagaRecebida[];
    modoMinhasVagas?: boolean;
    modoSalvas?: boolean;
    respondidos?: Set<number>;
    candidatados?: Set<number>;
    salvas?: Set<number>;
    salvando?: boolean;
    onSalvar?: (vagaId: number) => void | boolean | Promise<void | boolean>;
    onRemoverSalva?: (vagaId: number) => void | boolean | Promise<void | boolean>;
    carregando?: boolean;
}

export default function ListaVagaCandidato({
    vagas,
    modoMinhasVagas = false,
    modoSalvas = false,
    respondidos,
    candidatados,
    salvas,
    salvando = false,
    onSalvar,
    onRemoverSalva,
    carregando = false,
}: propsListaCandidato) {
    if (carregando) {
        return (
            <div className='w-full mt-6 text-center font-(family-name:--font-jost) font-semibold text-blue-950/80'>
                Carregando vagas...
            </div>
        );
    }

    if (!vagas.length) {
        return (
            <div className='w-full mt-6 text-center font-(family-name:--font-jost) font-semibold text-blue-950/80'>
                Nenhuma vaga encontrada.
            </div>
        );
    }

    return (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-4 sm:mt-6'>
            {vagas.map((vaga, index) => (
                <Reveal
                    delay={Math.min(80 * (index + 1), 400)}
                    key={vaga.vagaId}>
                    <CardVagaCandidato
                        modoMinhasVagas={modoMinhasVagas}
                        modoSalvas={modoSalvas}
                        vagaRecebida={vaga}
                        questionarioRespondido={respondidos?.has(vaga.vagaId)}
                        candidatado={candidatados?.has(vaga.vagaId)}
                        salva={salvas?.has(vaga.vagaId)}
                        salvando={salvando}
                        onSalvar={() => onSalvar?.(vaga.vagaId)}
                        onRemoverSalva={() => onRemoverSalva?.(vaga.vagaId)}
                    />
                </Reveal>
            ))}
        </div>
    );
}
