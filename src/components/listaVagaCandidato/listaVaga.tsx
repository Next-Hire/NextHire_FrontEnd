import CardVaga from "../cardVagaCandidato/cardVaga";
import "../listaVaga/listaVaga.css"
import Reveal from "../Reveal";

export default function ListaVaga() {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-4 sm:mt-6'>
            <Reveal delay={80}><CardVaga modoMinhasVagas questionarioRespondido={false}/></Reveal>
            <Reveal delay={160}><CardVaga modoMinhasVagas questionarioRespondido={true}/></Reveal>
            <Reveal delay={240}><CardVaga modoMinhasVagas questionarioRespondido={false}/></Reveal>
            <Reveal delay={320}><CardVaga modoMinhasVagas questionarioRespondido={false}/></Reveal>
        </div>
    );
}