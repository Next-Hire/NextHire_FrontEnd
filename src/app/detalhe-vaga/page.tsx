import Header from '@/components/header/header';
import { DoorOpen, DoorClosed } from 'lucide-react';
import './detalheVaga.css';


export default function DetalheVagaPage() {
    return (
        <>
            <Header />
            <main className='containerDetalheVagaMain'>
                <div className='layoutGuide'>
                    <div className='flex flex-col gap-3'>
                        <h1 className='titulo'>Desenvolvedor Full-Stack Jr (.NET)</h1>
                        <div className='flex flex-col gap-2'>
                            <div className='dataVaga'>
                                <DoorOpen />
                                <p>09/07/2026</p>
                            </div>
                            <div className='dataVaga'>
                                <DoorClosed />
                                <p>09/08/2026</p>
                            </div>
                        </div>
                    </div>

                    <div className='flex gap-2'>
                        <p className='info'>R$ 0000,00</p>
                        <p className='info'>Híbrido</p>
                        <p className='info'>CLT</p>
                        <p className='info'>8h por dia</p>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <h2 className='subtitulo'>Descrição da vaga:</h2>
                        <p>Lorem ipsum dolor sit amet consectetur. Molestie tortor pellentesque sed arcu tortor augue senectus. Suspendisse rhoncus urna consectetur velit mattis in. Tincidunt diam vehicula sit lectus sodales tempus nibh metus eget.

                            Netus etiam feugiat morbi amet dui orci elementum. Viverra et sed faucibus id eu molestie et. Vitae platea pellentesque amet nulla urna. Amet non enim magna morbi cursus lacus dictumst dictum nisi. Interdum neque imperdiet tellus interdum elementum nibh urna. Tincidunt non aliquam justo ornare cursus adipiscing magna donec.</p>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <h2 className='subtitulo'>Requisitos</h2>
                        <div className='flex gap-2'>
                            <p className='info'>Sql Server</p>
                            <p className='info'>JavaScript</p>
                            <p className='info'>ASP.NET Core</p>
                            <p className='info'>Next.js</p>
                            <p className='info'>TypeScript</p>
                            <p className='info'> API RESTful</p>
                        </div>
                    </div>

                    <button className='botaoEscuro w-[30%]'>Candidatar-se</button>
                </div>
            </main>
        </>
    );
}