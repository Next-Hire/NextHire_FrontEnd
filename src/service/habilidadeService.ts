import { api } from "./api";

export interface Habilidade {
    habilidadeId: number,
    codigo: string,
    nome: string
}

export const habilidadeService = {
    async listarHabilidades(): Promise<Habilidade[]> {
        const { data } = await api.get<Habilidade[]>("Habilidade");
        return data;
    }
}
