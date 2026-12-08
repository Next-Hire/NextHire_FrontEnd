'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import type { Questao } from '@/service/questaoService';

type ModalQuestionarioProps = {
    aberto: boolean;
    onClose: () => void;
    questoes: Questao[];
    /** Geração/listagem em andamento. */
    carregando?: boolean;
    salvandoQuestao?: boolean;
    /** Retorna true quando a questão foi salva (para limpar o campo). */
    onSalvarQuestao?: (texto: string) => Promise<boolean>;
    /** Gera mais questões para a vaga que já possui questionário. */
    onGerarMais?: () => void;
    onAprovar?: () => void;
};

function rotulo(valor?: string | null) {
    if (!valor)
        return '';

    return valor
        .replace(/_/g, ' ')
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .toLowerCase();
}

export default function ModalQuestionario({
    aberto,
    onClose,
    questoes,
    carregando = false,
    salvandoQuestao = false,
    onSalvarQuestao,
    onGerarMais,
    onAprovar,
}: ModalQuestionarioProps) {
    const [novaQuestao, setNovaQuestao] = useState('');

    async function handleSalvarQuestao() {
        const texto = novaQuestao.trim();

        if (!texto || salvandoQuestao)
            return;

        const salvou = await onSalvarQuestao?.(texto);

        if (salvou)
            setNovaQuestao('');
    }

    function handleAprovar() {
        if (carregando)
            return;

        onAprovar?.();
        onClose();
    }

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-blue-950/40 backdrop-blur-[3px] p-4 transition-all duration-300 ease-out ${aberto
                    ? 'opacity-100 visible pointer-events-auto'
                    : 'opacity-0 invisible pointer-events-none'
                }`}
            onClick={onClose}
            aria-hidden={!aberto}
        >
            <div
                className={`card w-full max-w-2xl max-h-[90vh] p-8 flex flex-col gap-4 overflow-y-auto transition-all duration-300 ease-out ${aberto
                        ? 'opacity-100 scale-100 translate-y-0'
                        : 'opacity-0 scale-95 translate-y-4'
                    }`}
                onClick={(e) => e.stopPropagation()} // impede de um clique sem querer dentro do card do modal o feche, o card só vai fechar se clicar no x ou fora dele
            >
                {/* Cabeçalho */}
                <div className='relative flex items-center justify-center pb-1'>
                    <h3 className='titulo'>
                        Questionário
                    </h3>
                    <button
                        type='button'
                        onClick={onClose}
                        aria-label='Fechar modal'
                        className='absolute right-0 top-1/2 -translate-y-1/2 text-blue-950 hover:opacity-75 cursor-pointer'
                    >
                        <X className='w-5 h-5' />
                    </button>
                </div>

                <p className='text-center text-sm text-blue-950/70 font-(family-name:--font-jost)'>
                    {questoes.length} quest{questoes.length === 1 ? 'ão' : 'ões'} cadastrada{questoes.length === 1 ? '' : 's'}
                </p>

                {/* Lista de questões */}
                <div className='border border-blue-950/30 rounded-xl p-4 flex flex-col gap-3.5 max-h-80 overflow-y-auto'>
                    {carregando && (
                        <p className='text-sm text-blue-950/70 font-(family-name:--font-jost)'>
                            {questoes.length > 0
                                ? 'Gerando mais questões com o agente... isso pode levar alguns minutos.'
                                : 'Gerando questões com o agente... isso pode levar alguns minutos.'}
                        </p>
                    )}

                    {!carregando && questoes.length === 0 && (
                        <p className='text-sm text-blue-950/70 font-(family-name:--font-jost)'>
                            Nenhuma questão cadastrada nesta vaga ainda.
                        </p>
                    )}

                    {questoes.map((questao) => (
                        <div
                            key={questao.questaoId}
                            className='border border-blue-950/50 rounded-lg px-4 py-3 text-blue-950 font-(family-name:--font-jost) text-sm leading-relaxed'
                        >
                            <p className='font-medium'>{questao.textoQuestao}</p>
                            {questao.alternativas.length > 0 && (
                                <ul className='pl-4 mt-1 flex flex-col gap-0.5'>
                                    {questao.alternativas.map((alternativa) => (
                                        <li
                                            key={alternativa.alternativaId}
                                            className={alternativa.alternativaCorreta ? 'font-semibold' : ''}
                                        >
                                            {alternativa.textoAlternativa}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <p className='mt-2 text-[11px] uppercase tracking-wide text-blue-950/60'>
                                {[
                                    rotulo(questao.classificacaoQuestao),
                                    rotulo(questao.tipoQuestao),
                                    rotulo(questao.dificuldade),
                                ].filter(Boolean).join(' · ')}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Nova questão + ações */}
                <div className='flex flex-col gap-3'>
                    {/* <textarea
                        rows={3}
                        placeholder='Escreva uma questão...'
                        className='w-full rounded-lg border border-blue-950/30 p-3 text-sm text-blue-950 font-(family-name:--font-jost) focus:outline-none focus:border-blue-950'
                        value={novaQuestao}
                        onChange={(e) => setNovaQuestao(e.target.value)}
                    /> */}

                    <div className='flex flex-col items-end gap-4'>
                        <div className='flex flex-wrap items-center justify-end gap-3'>
                            {questoes.length > 0 && (
                                <button
                                    type='button'
                                    className='botaoClaro text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                                    onClick={onGerarMais}
                                    disabled={carregando || salvandoQuestao}
                                >
                                    {carregando ? 'Gerando...' : 'Gerar mais questões'}
                                </button>
                            )}
                            {/* 
                            <button
                                type='button'
                                className='botaoClaro text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                                onClick={handleSalvarQuestao}
                                disabled={salvandoQuestao || !novaQuestao.trim()}
                            >
                                {salvandoQuestao ? 'Salvando...' : 'Salvar questão'}
                                </button> */}

                            <button
                                type='button'
                                onClick={handleAprovar}
                                disabled={carregando}
                                className='botaoEscuro cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                Aprovar questionário e publicar vaga
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
