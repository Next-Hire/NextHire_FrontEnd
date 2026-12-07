import { api } from "@/service/api";
import { mapearEntrevistaResumida } from "@/lib/entrevistaMapeamento";
import {
    CriarEntrevistaDTO,
    EntrevistaApiDTO,
    EntrevistaApiDTO_Resumida,
    EntrevistaEvento,
    TipoEntrevistaApiDTO,
} from "@/@types/entrevistaTypes";

function extrairLista<T>(data: unknown): T[] {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (typeof data === "object" && "$values" in data && Array.isArray((data as any).$values)) {
        return (data as any).$values;
    }
    return [data as T];
}

export const entrevistaService = {
    async listarEntrevistas_resumidas(): Promise<EntrevistaEvento[]> {
        const response = await api.get("Entrevista/resumida");
        console.log("[API Entrevista/resumida] status:", response.status, "data:", response.data);

        const lista = extrairLista<EntrevistaApiDTO_Resumida>(response.data);

        return lista
            .filter((e) => e && e.statusEntrevista !== false)
            .map(mapearEntrevistaResumida);
    },

    async listarTiposEntrevista(): Promise<TipoEntrevistaApiDTO[]> {
        const response = await api.get("TipoEntrevista");
        return extrairLista<TipoEntrevistaApiDTO>(response.data);
    },

    async buscarEntrevistaPorId(entrevistaId: number): Promise<EntrevistaApiDTO> {
        const { data } = await api.get<EntrevistaApiDTO>(`entrevista/${entrevistaId}`);
        return data;
    },

async cadastrarEntrevista(dados: CriarEntrevistaDTO): Promise<EntrevistaApiDTO> {
    try {
        const { data } = await api.post<EntrevistaApiDTO>("Entrevista/", dados);
        return data;
    } catch (error: any) {
        const responseData = error.response?.data;
        const message =
            (typeof responseData === "string" && responseData) ||
            responseData?.message ||
            responseData?.mensagem ||
            `Não foi possível cadastrar a entrevista ${dados.tituloEntrevista}`;

        throw new Error(message);
    }
}
};