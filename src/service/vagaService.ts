import { api } from "./api";
import type { VagaHomeDTO } from "@/@type/vaga";

export const vagaService = {
    async listarVagasAbertas(): Promise<VagaHomeDTO[]> {
        try {
            const { data } = await api.get<VagaHomeDTO[]>("Vaga/status", {
                params: { status: true },
            });

            return Array.isArray(data) ? data : [];
        } catch (error: any) {
            // O back-end responde 404 quando ainda não existem vagas abertas.
            if (error?.response?.status === 404) return [];
            throw error;
        }
    },
};
