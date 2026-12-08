'use client';
import { useMemo, useState } from 'react';
import LightRays from '@/components/reactbits/LightRays';
import HeaderCandidato from '@/components/headerCandidato/headerCandidato';
import { Rocket, SlidersHorizontal, UserRoundCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ListaVagaCandidato from '@/components/listaVaga/listaVagaCandidato';
import { useCandidatoVagas } from '@/hooks/useCandidatoVagas';

function normalizarTexto(valor?: string) {
    return (valor ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

export default function CandidatoPage() {
    const [filtrosAbertos, setFiltrosAbertos] = useState(false);
    const [modalidade, setModalidade] = useState('');
    const [contrato, setContrato] = useState('');
    const [setorId, setSetorId] = useState<number | ''>('');
    const [termoBusca, setTermoBusca] = useState('');

    const {
        vagas,
        minhasVagas,
        idsCandidatados,
        idsSalvos,
        carregandoVagas,
        processando,
        salvarVaga,
        removerVagaSalva,
    } = useCandidatoVagas();

    const setoresDisponiveis = useMemo(() => {
        const mapa = new Map<number, string>();

        vagas.forEach((vaga) => {
            if (vaga.setorId != null) mapa.set(vaga.setorId, vaga.nomeSetor);
        });

        return Array.from(mapa.entries())
            .map(([id, nome]) => ({ id, nome }))
            .sort((a, b) => a.nome.localeCompare(b.nome));
    }, [vagas]);

    const vagasFiltradas = useMemo(() => {
        const termo = normalizarTexto(termoBusca.trim());

        return vagas.filter((vaga) => {
            const bateTermo =
                !termo ||
                [vaga.titulo, vaga.descricao, vaga.nomeEmpresa, vaga.nomeSetor].some((campo) =>
                    normalizarTexto(campo).includes(termo)
                );
            const bateModalidade =
                !modalidade ||
                normalizarTexto(vaga.modeloTrabalho).includes(normalizarTexto(modalidade));
            const bateContrato =
                !contrato ||
                normalizarTexto(vaga.regimeContratual || vaga.tipoVaga).includes(
                    normalizarTexto(contrato)
                );
            const bateSetor = !setorId || vaga.setorId === setorId;

            return bateTermo && bateModalidade && bateContrato && bateSetor;
        });
    }, [vagas, termoBusca, modalidade, contrato, setorId]);

    return (
        <main className='flex flex-col justify-center overflow-x-hidden min-h-dvh bg-linear-to-t from-blue-700/25 to-blue-500/0'>
            <HeaderCandidato />
            <section className='relative isolate overflow-hidden flex flex-col justify-center items-center min-h-[76dvh] w-full px-4 py-12 sm:px-6 lg:px-0 lg:py-0'>
                <div className='absolute inset-0 -z-10'>
                    <LightRays
                        raysOrigin="top-center"
                        raysColor="#063ed4"
                        raysSpeed={1}
                        lightSpread={0.38}
                        rayLength={3}
                        glow={0.6}
                        haze={0.25}
                        followMouse
                        mouseInfluence={0.1}
                        rayDensity={1}
                        tilt={0}
                        raySharpness={0.35}
                        atmosphere={1}
                        intensity={1}
                        fadeDistance={1}
                        saturation={0.75}
                        noiseAmount={0}
                        distortion={0}
                        pulsating={false}
                        cursorShadow
                        clickPulse
                        intro
                        lightMode
                    />
                </div>
                <div className='flex flex-col items-center justify-center text-center gap-6 sm:gap-8 lg:gap-12 w-full max-w-6xl lg:w-[80%]'>
                    <Reveal delay={0} className='w-full'>
                        <h1 className='mx-auto text-center w-full max-w-2xl text-3xl sm:text-5xl lg:text-6xl leading-tight font-semibold font-(family-name:--font-instrument-sans) text-blue-950'>Encontre sua próxima vaga com o NextHire</h1>
                    </Reveal>
                    <Reveal delay={120} className='w-full'>
                        <h2 className='mx-auto text-center w-full max-w-xl text-base sm:text-xl lg:text-2xl leading-relaxed font-semibold text-blue-950'>Conectamos você a sua próxima vaga na Vortex, para que seja possível continuar gerando soluções úteis e precisas para tecnologia.</h2>
                    </Reveal>
                    <Reveal delay={220} className='w-full sm:w-auto flex justify-center'>
                        <button
                            type='button'
                            className='botaoEscuro w-full! sm:w-auto!'
                            onClick={() => document.getElementById('vagas')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Confira nossas vagas
                        </button>
                    </Reveal>
                </div>
            </section>
            <section className='flex flex-col justify-center items-center min-h-[100dvh] w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-0'>
                <div className='flex flex-col items-center gap-8 w-full max-w-6xl lg:w-[80%]'>
                    <Reveal delay={0} className='w-full'>
                        <h2 className='titulo text-center w-full text-2xl! sm:text-3xl! lg:text-4xl! leading-tight'>As portas estão sempre abertas para a inovação</h2>
                    </Reveal>

                    <div className='grid grid-cols-2 gap-3 sm:gap-6 w-full'>
                        <Reveal delay={80} className='h-full'>
                            <div className='card h-full flex flex-col justify-between gap-2.5 sm:gap-4 my-0! p-3.5! sm:p-8! border border-blue-950/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'>
                                <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4'>
                                    <div className='flex items-center justify-center p-2.5 sm:p-3.5 bg-linear-to-b from-[#0A39B8] to-indigo-500 rounded-full shadow-md shrink-0'>
                                        <Rocket className='text-white h-5 w-5 sm:h-8 sm:w-8' />
                                    </div>
                                    <h3 className='text-blue-950 font-(family-name:--font-instrument-sans) font-bold text-base sm:text-2xl leading-tight'>Vagas atualizadas</h3>
                                </div>
                                <p className='text-blue-950/80 font-(family-name:--font-jost) font-medium text-xs sm:text-lg leading-snug sm:leading-relaxed'>
                                    Novas oportunidades publicadas a todo momento
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={160} className='h-full'>
                            <div className='card h-full flex flex-col justify-between gap-2.5 sm:gap-4 my-0! p-3.5! sm:p-8! border border-blue-950/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'>
                                <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4'>
                                    <div className='flex items-center justify-center p-2.5 sm:p-3.5 bg-linear-to-b from-[#0A39B8] to-indigo-500 rounded-full shadow-md shrink-0'>
                                        <UserRoundCheck className='text-white h-5 w-5 sm:h-8 sm:w-8' />
                                    </div>
                                    <h3 className='text-blue-950 font-(family-name:--font-instrument-sans) font-bold text-base sm:text-2xl leading-tight'>Candidatura rígida</h3>
                                </div>
                                <p className='text-blue-950/80 font-(family-name:--font-jost) font-medium text-xs sm:text-lg leading-snug sm:leading-relaxed'>
                                    Candidate-se e acompanhe tudo de um só lugar
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={240} className='col-span-2'>
                            <div className='card flex flex-col items-center gap-4 sm:gap-8 my-0! p-4! sm:p-10! border border-blue-950/10'>
                                <img src='/imgs/imgHome.png' alt='NextHire Candidato' className='w-24 h-24 sm:w-32 sm:h-32 rounded-full shadow-md' />
                                <div className='grid grid-cols-3 gap-2 sm:gap-4 w-full pt-2 sm:pt-6'>
                                    <div className='flex flex-col items-center justify-start text-center gap-0.5 sm:gap-1 px-1 sm:px-4'>
                                        <span className='text-2xl sm:text-5xl font-bold font-(family-name:--font-instrument-sans) bg-linear-to-b from-[#0A39B8] to-indigo-500 bg-clip-text text-transparent'>
                                            {String(vagas.length).padStart(2, '0')}
                                        </span>
                                        <p className='text-blue-950 font-(family-name:--font-jost) font-semibold text-[11px] sm:text-lg leading-tight'>Vagas abertas</p>
                                    </div>
                                    <div className='flex flex-col items-center justify-start text-center gap-0.5 sm:gap-1 px-1 sm:px-4'>
                                        <span className='text-2xl sm:text-5xl font-bold font-(family-name:--font-instrument-sans) bg-linear-to-b from-[#0A39B8] to-indigo-500 bg-clip-text text-transparent'>
                                            {String(setoresDisponiveis.length).padStart(2, '0')}
                                        </span>
                                        <p className='text-blue-950 font-(family-name:--font-jost) font-semibold text-[11px] sm:text-lg leading-tight'>Setores para contratação</p>
                                    </div>
                                    <div className='flex flex-col items-center justify-start text-center gap-0.5 sm:gap-1 px-1 sm:px-4'>
                                        <span className='text-2xl sm:text-5xl font-bold font-(family-name:--font-instrument-sans) bg-linear-to-b from-[#0A39B8] to-indigo-500 bg-clip-text text-transparent'>
                                            {String(minhasVagas.length).padStart(2, '0')}
                                        </span>
                                        <p className='text-blue-950 font-(family-name:--font-jost) font-semibold text-[11px] sm:text-lg leading-tight'>Candidaturas enviadas</p>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
            <section id='vagas' className='h-auto w-full max-w-6xl lg:w-[80%] self-center flex flex-col gap-4 py-12 px-4 sm:px-6 lg:px-0'>
                <Reveal delay={0} className='flex flex-col items-center text-center gap-4 w-full'>
                    <h2 className='titulo text-center w-full text-2xl! sm:text-3xl! lg:text-4xl! leading-tight'>Vagas para seu perfil</h2>
                    <p className='font-(family-name:--font-jost) text-blue-950 text-base sm:text-lg lg:text-xl'>Separamos as vagas ideais com base no seu currículo, cadastre-se agora!</p>
                </Reveal>
                <Reveal delay={100} className='w-full'>
                    <div className='flex flex-row flex-wrap justify-between items-center gap-4 w-full mt-4 sm:mt-6'>
                        <div className='flex flex-row justify-between items-center gap-3 sm:gap-4 w-full'>
                            <input
                                className='input min-w-0 flex-1'
                                placeholder='Buscar vagas...'
                                value={termoBusca}
                                onChange={(e) => setTermoBusca(e.target.value)}
                            />
                            <button
                                type='button'
                                className={`${filtrosAbertos ? 'botaoEscuro' : 'botaoClaro'} cursor-pointer shrink-0`}
                                onClick={() => setFiltrosAbertos((prev) => !prev)}
                                aria-expanded={filtrosAbertos}
                                aria-label='Filtrar vagas'
                            >
                                <SlidersHorizontal />
                            </button>
                        </div>

                        {filtrosAbertos && (
                            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full animate-in fade-in slide-in-from-top-2 duration-200'>
                                <select
                                    className='input cursor-pointer'
                                    value={modalidade}
                                    onChange={(e) => setModalidade(e.target.value)}
                                    aria-label='Filtrar por modalidade'
                                >
                                    <option value=''>Modalidade (Todas)</option>
                                    <option value='presencial'>Presencial</option>
                                    <option value='hibrido'>Híbrido</option>
                                    <option value='remoto'>Remoto</option>
                                </select>

                                <select
                                    className='input cursor-pointer'
                                    value={contrato}
                                    onChange={(e) => setContrato(e.target.value)}
                                    aria-label='Filtrar por tipo de contrato'
                                >
                                    <option value=''>Contrato (Todos)</option>
                                    <option value='clt'>CLT</option>
                                    <option value='pj'>PJ</option>
                                    <option value='estagio'>Estágio</option>
                                    <option value='temporario'>Temporário</option>
                                </select>

                                <select
                                    className='input cursor-pointer'
                                    value={setorId}
                                    onChange={(e) => setSetorId(e.target.value ? Number(e.target.value) : '')}
                                    aria-label='Filtrar por setor'
                                >
                                    <option value=''>Setor (Todos)</option>
                                    {setoresDisponiveis.map((setor) => (
                                        <option key={setor.id} value={setor.id}>
                                            {setor.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>
                </Reveal>
                <ListaVagaCandidato
                    vagas={vagasFiltradas}
                    candidatados={idsCandidatados}
                    salvas={idsSalvos}
                    salvando={processando}
                    onSalvar={salvarVaga}
                    onRemoverSalva={removerVagaSalva}
                    carregando={carregandoVagas}
                />
            </section>
        </main>
    );
}