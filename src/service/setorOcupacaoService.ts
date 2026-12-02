import { SetorAtualizado, SetorCadastrado, SetorRecebido } from "@/@types/setorOcupacao";
import { api } from "./api";

export const setorOcupacaoService = {
    async listarSetores(): Promise<SetorRecebido[]> {
        const response = await api.get("SetorOcupacao");
        return response.data;
    },

    async buscarSetorPorId(setorId: number): Promise<SetorRecebido> {
        const response = await api.get(`SetorOcupacao/${setorId}`);
        return response.data;
    },

    async adicionarSetor(setor: SetorCadastrado): Promise<SetorCadastrado> {
        const response = await api.post("SetorOcupacao", setor);
        return response.data;
    },

    async atualizarSetor(setorId: number, setor: SetorAtualizado): Promise<SetorAtualizado> {
        const response = await api.patch(`SetorOcupacao/${setorId}`, setor);
        return response.data;
    },

    async removerSetor(setorId: number) {
        const response = await api.delete(`SetorOcupacao/${setorId}`);
        return response.data;
    }
};
