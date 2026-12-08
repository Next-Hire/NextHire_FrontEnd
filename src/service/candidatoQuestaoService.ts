import {
    CriarCandidatoQuestaoDTO,
    QuestaoCandidato,
    RespostaCandidatoQuestao,
} from "@/@types/candidatoQuestao";
import { api } from "./api";

export const candidatoQuestaoService = {
    async listarEmBranco(
        candidatoId: number,
        vagaId: number
    ): Promise<QuestaoCandidato[]> {
        const { data } = await api.get<QuestaoCandidato[]>(
            `CandidatoQuestao/em-branco/candidato/${candidatoId}/vaga/${vagaId}`
        );
        return Array.isArray(data) ? data : [];
    },

    async listarRespostas(
        candidatoId: number,
        vagaId: number
    ): Promise<RespostaCandidatoQuestao[]> {
        const { data } = await api.get<RespostaCandidatoQuestao[]>(
            `CandidatoQuestao/candidato/${candidatoId}/vaga/${vagaId}`
        );
        return Array.isArray(data) ? data : [];
    },

    async responder(
        payload: CriarCandidatoQuestaoDTO
    ): Promise<RespostaCandidatoQuestao> {
        const { data } = await api.post<RespostaCandidatoQuestao>(
            "CandidatoQuestao",
            payload
        );
        return data;
    },

    async existe(questaoId: number, candidatoId: number): Promise<boolean> {
        const { data } = await api.get<boolean>("CandidatoQuestao/existe", {
            params: { questaoId, candidatoId },
        });
        return Boolean(data);
    },
};
