'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ClipboardList, Loader2 } from 'lucide-react';
import HeaderCandidato from '@/components/headerCandidato/headerCandidato';
import { useAuth } from '@/context/AuthContext';
import { useCandidatoQuestao, normalizarTipoQuestao } from '@/hooks/useCandidatoQuestao';
import { useCandidatoVagas } from '@/hooks/useCandidatoVagas';
import { candidatoVagaService } from '@/service/candidatoVagaService';
import '@/app/(candidato)/questionario/questionario.css';

export default function QuestionarioVagaPage() {
    const router = useRouter();
    const params = useParams<{ vagaId: string }>();
    const vagaId = Number(params.vagaId);

    const { usuario } = useAuth();
    const {
        questoes,
        respostas,
        respondidas,
        carregando,
        enviando,
        erro,
        concluido,
        totalRespondidas,
        definirResposta,
        enviarRespostas,
    } = useCandidatoQuestao(vagaId);

    const {
        idsCandidatados,
        efetuarCandidatura,
        processando,
    } = useCandidatoVagas();

    const [vagaTitulo, setVagaTitulo] = useState('');
    const [sucesso, setSucesso] = useState(false);

    const candidatado = idsCandidatados.has(vagaId);
    const jaRespondido = concluido || (respondidas.length > 0 && questoes.length === 0);
    const percentualProgresso =
        questoes.length > 0
            ? Math.round((totalRespondidas / questoes.length) * 100)
            : 0;

    useEffect(() => {
        if (!vagaId || Number.isNaN(vagaId)) return;

        let ativo = true;

        candidatoVagaService
            .buscarVagaPorId(vagaId)
            .then((vaga) => {
                if (ativo) setVagaTitulo(vaga.titulo);
            })
            .catch(() => {
                // O título é apenas informativo.
            });

        return () => {
            ativo = false;
        };
    }, [vagaId]);

    const concluirCandidatura = async () => {
        if (candidatado) {
            setSucesso(true);
            return;
        }

        const aplicado = await efetuarCandidatura(vagaId);
        if (aplicado) setSucesso(true);
    };

    const enviarFormulario = async (e: React.FormEvent) => {
        e.preventDefault();

        const respostasEnviadas = await enviarRespostas();
        if (!respostasEnviadas) return;

        if (candidatado) {
            setSucesso(true);
            return;
        }

        await concluirCandidatura();
    };

    if (!usuario) {
        return (
            <>
                <HeaderCandidato />
                <main className='containerQuestionarioMain'>
                    <section className='card flex flex-col items-center gap-6 text-center max-w-lg'>
                        <ClipboardList className='w-12 h-12 text-blue-950' />
                        <h1 className='titulo text-2xl! text-center'>Entre para responder</h1>
                        <p className='font-(family-name:--font-jost) text-blue-950/80'>
                            Você precisa estar logado como candidato para responder ao questionário e se candidatar.
                        </p>
                        <button
                            type='button'
                            className='botaoEscuro w-full! sm:w-auto!'
                            onClick={() => router.push('/login')}
                        >
                            Ir para o login
                        </button>
                    </section>
                </main>
            </>
        );
    }

    if (carregando) {
        return (
            <>
                <HeaderCandidato />
                <main className='containerQuestionarioMain'>
                    <div className='flex items-center gap-3 text-blue-950 font-(family-name:--font-jost) font-semibold'>
                        <Loader2 className='w-5 h-5 animate-spin' />
                        Carregando questionário...
                    </div>
                </main>
            </>
        );
    }

    if (sucesso) {
        return (
            <>
                <HeaderCandidato />
                <main className='containerQuestionarioMain'>
                    <section className='card flex flex-col items-center gap-6 text-center max-w-xl'>
                        <CheckCircle2 className='w-16 h-16 text-emerald-600' />
                        <h1 className='titulo text-2xl! text-center'>Candidatura enviada!</h1>
                        <p className='font-(family-name:--font-jost) text-blue-950/80 text-lg'>
                            {vagaTitulo
                                ? `Sua candidatura para a vaga "${vagaTitulo}" foi registrada com sucesso.`
                                : 'Sua candidatura foi registrada com sucesso.'}
                        </p>
                        <div className='flex flex-col sm:flex-row gap-3 w-full sm:w-auto'>
                            <button
                                type='button'
                                className='botaoEscuro w-full! sm:w-auto!'
                                onClick={() => router.push('/minhas-vagas')}
                            >
                                Ver minhas vagas
                            </button>
                            <button
                                type='button'
                                className='botaoClaro w-full! sm:w-auto!'
                                onClick={() => router.push('/candidato')}
                            >
                                Explorar mais vagas
                            </button>
                        </div>
                    </section>
                </main>
            </>
        );
    }

    if (jaRespondido) {
        return (
            <>
                <HeaderCandidato />
                <main className='containerQuestionarioMain'>
                    <section className='card flex flex-col items-center gap-6 text-center max-w-xl'>
                        <ClipboardList className='w-16 h-16 text-blue-950' />
                        <h1 className='titulo text-2xl! text-center'>Questionário já respondido</h1>
                        <p className='font-(family-name:--font-jost) text-blue-950/80 text-lg'>
                            {candidatado
                                ? 'Sua candidatura já foi enviada para esta vaga.'
                                : 'Você já respondeu ao questionário desta vaga. Falta apenas confirmar sua candidatura.'}
                        </p>
                        {candidatado ? (
                            <button
                                type='button'
                                className='botaoEscuro w-full! sm:w-auto!'
                                onClick={() => router.push('/minhas-vagas')}
                            >
                                Ver minhas vagas
                            </button>
                        ) : (
                            <button
                                type='button'
                                className='botaoEscuro w-full! sm:w-auto!'
                                onClick={concluirCandidatura}
                                disabled={processando}
                            >
                                {processando ? 'Enviando...' : 'Concluir candidatura'}
                            </button>
                        )}
                    </section>
                </main>
            </>
        );
    }

    if (questoes.length === 0 && respondidas.length === 0) {
        return (
            <>
                <HeaderCandidato />
                <main className='containerQuestionarioMain'>
                    <section className='card flex flex-col items-center gap-6 text-center max-w-xl'>
                        <ClipboardList className='w-16 h-16 text-blue-950' />
                        <h1 className='titulo text-2xl! text-center'>
                            {candidatado ? 'Candidatura já enviada' : 'Vaga sem questionário'}
                        </h1>
                        <p className='font-(family-name:--font-jost) text-blue-950/80 text-lg'>
                            {candidatado
                                ? 'Você já está candidatado a esta vaga.'
                                : 'Esta vaga não possui questionário. Deseja confirmar sua candidatura?'}
                        </p>
                        <button
                            type='button'
                            className='botaoEscuro w-full! sm:w-auto!'
                            onClick={() => (candidatado ? router.push('/minhas-vagas') : concluirCandidatura())}
                            disabled={processando}
                        >
                            {candidatado
                                ? 'Ver minhas vagas'
                                : processando
                                    ? 'Enviando...'
                                    : 'Confirmar candidatura'}
                        </button>
                    </section>
                </main>
            </>
        );
    }

    return (
        <>
            <HeaderCandidato />
            <main className='containerQuestionarioMain'>
                <div className='layoutGuide'>
                    <button
                        type='button'
                        onClick={() => router.back()}
                        className='flex items-center gap-2 text-blue-950 font-(family-name:--font-jost) font-semibold w-fit cursor-pointer hover:opacity-75'
                    >
                        <ArrowLeft className='w-5 h-5' /> Voltar
                    </button>

                    <h1 className='titulo flex justify-center text-center'>
                        {vagaTitulo ? `Questionário - ${vagaTitulo}` : 'Questionário'}
                    </h1>

                    <section className='card flex flex-col gap-6'>
                        {respondidas.length > 0 && (
                            <p className='font-(family-name:--font-jost) text-blue-950/80'>
                                Você já respondeu {respondidas.length} questão(ões) deste questionário.
                            </p>
                        )}

                        {erro && (
                            <p className='font-(family-name:--font-jost) font-semibold text-red-700'>
                                {erro}
                            </p>
                        )}

                        <form onSubmit={enviarFormulario} className='flex flex-col gap-8'>
                            <div className='flex flex-col gap-8'>
                                {questoes.map((questao, index) => {
                                    const tipo = normalizarTipoQuestao(questao.tipoQuestao);
                                    const alternativas = questao.alternativas?.length
                                        ? questao.alternativas
                                        : tipo === 'verdadeirofalso'
                                            ? [
                                                { alternativaId: 1, textoAlternativa: 'Verdadeiro' },
                                                { alternativaId: 2, textoAlternativa: 'Falso' },
                                            ]
                                            : [];
                                    const valor = respostas[questao.questaoId];
                                    const valorTexto = typeof valor === 'string' ? valor : '';
                                    const valoresMultiplos = Array.isArray(valor) ? valor : [];
                                    const ehMultipla = tipo === 'multiplaescolha';
                                    const ehDissertativa = tipo === 'dissertativa' || alternativas.length === 0;

                                    return (
                                        <div
                                            key={questao.questaoId}
                                            className='flex flex-col gap-4 pb-6 border-b border-[#D5E3F5] last:border-b-0 last:pb-0'
                                        >
                                            <div className='flex flex-col gap-1'>
                                                <p className='text-[#5265A3]'>
                                                    Pergunta <span>{index + 1}</span> de <span>{questoes.length}</span>
                                                </p>
                                                <h2 className='text-2xl font-bold text-blue-950'>
                                                    {questao.textoQuestao}
                                                </h2>
                                                {questao.classificacaoQuestao && (
                                                    <span className='text-sm font-semibold text-[#5265A3]'>
                                                        {questao.classificacaoQuestao}
                                                    </span>
                                                )}
                                            </div>

                                            {ehDissertativa ? (
                                                <textarea
                                                    value={valorTexto}
                                                    onChange={(e) =>
                                                        definirResposta(questao.questaoId, e.target.value)
                                                    }
                                                    placeholder='Digite sua resposta...'
                                                    rows={5}
                                                    className='w-full p-4 rounded-md border border-[#D5E3F5] focus:border-blue-950 focus:outline-none font-(family-name:--font-jost) text-lg leading-relaxed text-blue-950 resize-y'
                                                />
                                            ) : (
                                                <div className='flex flex-col gap-3'>
                                                    {alternativas.map((alternativa) => {
                                                        const texto = alternativa.textoAlternativa;
                                                        const selecionada = ehMultipla
                                                            ? valoresMultiplos.includes(texto)
                                                            : valorTexto === texto;

                                                        return (
                                                            <label
                                                                key={alternativa.alternativaId}
                                                                htmlFor={`${questao.questaoId}-${alternativa.alternativaId}`}
                                                                className={`flex items-center gap-4 p-4 rounded-md border cursor-pointer transition-colors font-(family-name:--font-jost) ${selecionada
                                                                    ? 'border-blue-950 bg-blue-50/60'
                                                                    : 'border-[#D5E3F5] hover:bg-blue-50/30'
                                                                    }`}
                                                            >
                                                                <input
                                                                    id={`${questao.questaoId}-${alternativa.alternativaId}`}
                                                                    type={ehMultipla ? 'checkbox' : 'radio'}
                                                                    name={`questao-${questao.questaoId}`}
                                                                    value={texto}
                                                                    checked={selecionada}
                                                                    onChange={(e) => {
                                                                        if (ehMultipla) {
                                                                            const novo = e.target.checked
                                                                                ? [...valoresMultiplos, texto]
                                                                                : valoresMultiplos.filter((item) => item !== texto);
                                                                            definirResposta(questao.questaoId, novo);
                                                                            return;
                                                                        }

                                                                        definirResposta(questao.questaoId, texto);
                                                                    }}
                                                                    className='w-5 h-5 accent-blue-950 cursor-pointer shrink-0'
                                                                />
                                                                <span className='text-lg leading-relaxed text-blue-950'>
                                                                    {texto}
                                                                </span>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className='flex flex-col gap-2'>
                                <span className='flex justify-center text-base font-medium text-blue-950 font-(family-name:--font-jost)'>
                                    {percentualProgresso}% concluído ({totalRespondidas}/{questoes.length})
                                </span>
                                <div className='w-full h-3 bg-blue-100 rounded-full overflow-hidden'>
                                    <div
                                        className='h-full bg-blue-950 transition-all duration-300'
                                        style={{ width: `${percentualProgresso}%` }}
                                    />
                                </div>
                            </div>

                            <button
                                type='submit'
                                className='botaoEscuro w-full!'
                                disabled={enviando || processando}
                            >
                                {enviando || processando
                                    ? 'Enviando...'
                                    : 'Finalizar questionário e se candidatar'}
                            </button>
                        </form>
                    </section>
                </div>
            </main>
        </>
    );
}
