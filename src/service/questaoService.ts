import { api } from "./api";

export interface AlternativaQuestao {
    alternativaId: number;
    textoAlternativa: string;
    alternativaCorreta: boolean;
}

export interface Questao {
    questaoId: number;
    vagaId: number;
    tituloVaga?: string | null;
    textoQuestao: string;
    classificacaoQuestao: string;
    tipoQuestao: string;
    dificuldade?: string | null;
    alternativas: AlternativaQuestao[];
}

export interface NovaQuestao {
    textoQuestao: string;
    classificacaoQuestao: string;
    tipoQuestao: string;
    alternativas: { textoAlternativa: string; alternativaCorreta: boolean }[];
}

// A geração é feita pelo Next Agent (LM Studio) e pode levar alguns minutos.
const TIMEOUT_GERACAO = 300_000;

export const questaoService = {
    async listarPorVaga(vagaId: number): Promise<Questao[]> {
        const { data } = await api.get<Questao[]>(`Questao/vaga/${vagaId}`);
        return Array.isArray(data) ? data : [];
    },

    async gerar(vagaId: number): Promise<Questao[]> {
        const { data } = await api.post<Questao[]>(
            `Questao/vaga/${vagaId}/gerar`,
            null,
            { timeout: TIMEOUT_GERACAO }
        );
        return data;
    },

    async gerarMais(vagaId: number): Promise<Questao[]> {
        const { data } = await api.post<Questao[]>(
            `Questao/vaga/${vagaId}/gerar-mais`,
            null,
            { timeout: TIMEOUT_GERACAO }
        );
        return data;
    },

    async adicionar(vagaId: number, questao: NovaQuestao): Promise<Questao> {
        const { data } = await api.post<Questao>(
            `Questao/vaga/${vagaId}`,
            questao,
            { timeout: 60_000 }
        );
        return data;
    },
};
