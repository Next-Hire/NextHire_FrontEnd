import CardVagaCandidato from "../cardVaga/cardVagaCandidato";
import "../listaVaga/listaVaga.css"
import Reveal from "../Reveal";

export default function ListaVagaCandidato() {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-4 sm:mt-6'>
            <Reveal delay={80}><CardVagaCandidato modoMinhasVagas questionarioRespondido={false}/></Reveal>
            <Reveal delay={160}><CardVagaCandidato modoMinhasVagas questionarioRespondido={true}/></Reveal>
            <Reveal delay={240}><CardVagaCandidato modoMinhasVagas questionarioRespondido={false}/></Reveal>
            <Reveal delay={320}><CardVagaCandidato modoMinhasVagas questionarioRespondido={false}/></Reveal>
        </div>
    );
}
