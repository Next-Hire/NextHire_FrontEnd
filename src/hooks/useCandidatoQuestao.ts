'use client';

import { useCallback, useEffect, useState } from 'react';
import {
    QuestaoCandidato,
    RespostaCandidatoQuestao,
    RespostaQuestaoPayload,
} from '@/@types/candidatoQuestao';
import { useAuth } from '@/context/AuthContext';
import { candidatoQuestaoService } from '@/service/candidatoQuestaoService';

export type RespostaValor = string | string[] | boolean | null;

export function normalizarTipoQuestao(tipo: string): string {
    return (tipo ?? '').toLowerCase().replace(/[^a-z]/g, '');
}

function montarPayload(
    questao: QuestaoCandidato,
    valor: RespostaValor
): RespostaQuestaoPayload {
    const tipo = normalizarTipoQuestao(questao.tipoQuestao);

    if (tipo === 'multiplaescolha') {
        if (Array.isArray(valor)) return { respostas: valor };
        if (typeof valor === 'string' && valor.trim()) return { respostas: [valor] };
        return { respostas: [] };
    }

    if (tipo === 'verdadeirofalso') {
        if (typeof valor === 'boolean') return { resposta: valor };
        return { resposta: typeof valor === 'string' ? valor : null };
    }

    return { resposta: typeof valor === 'string' ? valor : null };
}

export function useCandidatoQuestao(vagaId: number) {
    const { usuario } = useAuth();
    const candidatoId = usuario?.usuarioId ?? 0;

    const [questoes, setQuestoes] = useState<QuestaoCandidato[]>([]);
    const [respostas, setRespostas] = useState<Record<number, RespostaValor>>({});
    const [respondidas, setRespondidas] = useState<RespostaCandidatoQuestao[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);
    const [concluido, setConcluido] = useState(false);

    const carregar = useCallback(async () => {
        if (!candidatoId || !vagaId) {
            setCarregando(false);
            return;
        }

        try {
            setCarregando(true);
            setErro(null);

            const [emBranco, existentes] = await Promise.all([
                candidatoQuestaoService.listarEmBranco(candidatoId, vagaId),
                candidatoQuestaoService.listarRespostas(candidatoId, vagaId),
            ]);

            setQuestoes(emBranco);
            setRespondidas(existentes);
            setConcluido(emBranco.length === 0 && existentes.length > 0);
        } catch (error: any) {
            if (error?.response?.status === 404) {
                setQuestoes([]);
                setRespondidas([]);
                setConcluido(false);
            } else {
                console.error('Erro ao carregar questionário do candidato', error);
                setErro('Não foi possível carregar o questionário.');
            }
        } finally {
            setCarregando(false);
        }
    }, [candidatoId, vagaId]);

    useEffect(() => {
        carregar();
    }, [carregar]);

    function definirResposta(questaoId: number, valor: RespostaValor) {
        setRespostas((prev) => ({ ...prev, [questaoId]: valor }));
    }

    function estaRespondida(questaoId: number): boolean {
        const valor = respostas[questaoId];

        if (Array.isArray(valor)) return valor.length > 0;
        if (typeof valor === 'string') return valor.trim().length > 0;
        return valor !== null && valor !== undefined;
    }

    const totalRespondidas = questoes.filter((questao) =>
        estaRespondida(questao.questaoId)
    ).length;

    async function enviarRespostas(): Promise<boolean> {
        if (!candidatoId) return false;

        const pendentes = questoes.filter(
            (questao) => !estaRespondida(questao.questaoId)
        );

        if (pendentes.length > 0) {
            setErro('Responda todas as questões antes de finalizar.');
            return false;
        }

        try {
            setEnviando(true);
            setErro(null);

            for (const questao of questoes) {
                try {
                    await candidatoQuestaoService.responder({
                        questaoId: questao.questaoId,
                        candidatoId,
                        respostaQuestao: montarPayload(
                            questao,
                            respostas[questao.questaoId]
                        ),
                    });
                } catch (error: any) {
                    const mensagem = error?.response?.data;

                    if (
                        typeof mensagem === 'string' &&
                        /j[aá]\s+respondeu/i.test(mensagem)
                    ) {
                        continue;
                    }

                    throw error;
                }
            }

            setConcluido(true);
            return true;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            setErro(
                typeof mensagem === 'string'
                    ? mensagem
                    : 'Não foi possível enviar as respostas.'
            );
            return false;
        } finally {
            setEnviando(false);
        }
    }

    return {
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
        recarregar: carregar,
    };
}
