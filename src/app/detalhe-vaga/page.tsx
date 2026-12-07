import HeaderCandidato from '@/components/header/headerCandidato';
import { DoorOpen, DoorClosed } from 'lucide-react';
import './detalheVaga.css';

export default function DetalheVagaPage() {
    return (
        <>
            <HeaderCandidato />
            <main className='containerDetalheVagaMain'>
                <div className='layoutGuide'>

                    {/* Seção de titulo e datas */}
                    <section className='card flex flex-col gap-5'>
                        <h1 className='titulo'>Desenvolvedor Full-Stack Jr (.NET)</h1>
                        <div className='flex flex-row items-center gap-4 sm:gap-6 flex-wrap'>
                            <div className='dataVaga'>
                                <DoorOpen size={20} color='#162456' className='shrink-0' />
                                <span>09/07/2026</span>
                            </div>
                            <div className='dataVaga'>
                                <DoorClosed size={20} color='#162456' className='shrink-0' />
                                <span>09/08/2026</span>
                            </div>
                        </div>
                    </section>

                    {/* Seção 2 - informações */}
                    <section className='card flex flex-col gap-6'>
                        <div className='flex flex-wrap gap-2'>
                            <span className='badgeVagaAzulEscuro'>R$ 0000,00</span>
                            <span className='badgeVagaAzulEscuro'>Híbrido</span>
                            <span className='badgeVagaAzulEscuro'>CLT</span>
                            <span className='badgeVagaAzulEscuro'>8h por dia</span>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <h2 className='subtitulo'>Descrição da vaga:</h2>
                            <div className='flex flex-col gap-3 textoDescricao'>
                                <p>
                                    Lorem ipsum dolor sit amet consectetur. Molestie tortor pellentesque sed arcu tortor augue senectus. Suspendisse rhoncus urna consectetur velit mattis in. Tincidunt diam vehicula sit lectus sodales tempus nibh metus eget.
                                </p>
                                <p>
                                    Netus etiam feugiat morbi amet dui orci elementum. Viverra et sed faucibus id eu molestie et. Vitae platea pellentesque amet nulla urna. Amet non enim magna morbi cursus lacus dictumst dictum nisi. Interdum neque imperdiet tellus interdum elementum nibh urna. Tincidunt non aliquam justo ornare cursus adipiscing magna donec.
                                </p>
                            </div>
                        </div>

                        <div className='flex flex-col gap-3'>
                            <h2 className='subtitulo'>Requisitos</h2>
                            <div className='flex flex-col gap-4'>
                                <div className='flex flex-wrap gap-2'>
                                    <span className='badgeVagaAzulEscuro'>Sql Server</span>
                                    <span className='badgeVagaAzulEscuro'>JavaScript</span>
                                    <span className='badgeVagaAzulEscuro'>ASP.NET Core</span>
                                    <span className='badgeVagaAzulEscuro'>Next.js</span>
                                    <span className='badgeVagaAzulEscuro'>TypeScript</span>
                                    <span className='badgeVagaAzulEscuro'>API RESTful</span>
                                </div>
                                <div className='flex flex-wrap gap-2'>
                                    <span className='badgeVagaSoftSkill'>Comunicação</span>
                                    <span className='badgeVagaSoftSkill'>Trabalho em Equipe</span>
                                    <span className='badgeVagaSoftSkill'>Organização</span>
                                    <span className='badgeVagaSoftSkill'>Proatividade</span>
                                    <span className='badgeVagaSoftSkill'>Raciocínio lógico</span>
                                    <span className='badgeVagaSoftSkill'>Autonomia</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Botão fora dos cards */}
                    <div className='flex justify-end'>
                        <button type='button' className='botaoCandidatar w-full sm:w-[30%] cursor-pointer'>
                            Candidatar-se
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}