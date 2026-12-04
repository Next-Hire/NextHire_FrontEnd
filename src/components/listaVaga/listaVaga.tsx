import CardVaga from "../cardVaga/cardVaga";
import "../listaVaga/listaVaga.css"
import Reveal from "../Reveal";

export default function ListaVaga() {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-4 sm:mt-6'>
            <Reveal delay={80}><CardVaga /></Reveal>
            <Reveal delay={160}><CardVaga /></Reveal>
            <Reveal delay={240}><CardVaga /></Reveal>
            <Reveal delay={320}><CardVaga /></Reveal>
        </div>
    );
}