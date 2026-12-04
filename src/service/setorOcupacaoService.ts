import { SetorAtualizado, SetorCadastrado, SetorRecebido } from "@/@types/setorOcupacao";
import { api } from "./api";

export const setorOcupacaoService = {
    async listarSetores(): Promise<SetorRecebido[]> {
        const response = await api.get("SetorOcupacao");
        return response.data;
    },

    async buscarSetorPorId(setorId: number): Promise<SetorRecebido> {
        const response = await api.get(`SetorOcupacao/BuscarPorId/${setorId}`);
        return response.data;
    },

    async adicionarSetor(setor: SetorCadastrado): Promise<SetorCadastrado> {
        const response = await api.post("SetorOcupacao", setor);
        return response.data;
    },

    async atualizarSetor(setorId: number, setor: SetorAtualizado): Promise<SetorAtualizado> {
        const response = await api.patch(`SetorOcupacao/Atualizar/${setorId}`, setor);
        return response.data;
    },

    async removerSetor(setorId: number, areaId: number, empresaId: number) {
        const params = new URLSearchParams({
            setorId: String(setorId),
            areaId: String(areaId),
            empresaId: String(empresaId),
        });
        const response = await api.delete(`SetorOcupacao?${params.toString()}`);
        return response.data;
    }
};
import { setorOcupacaoGET } from "@/@types/setorOcupacaoTypes";

type SetorOcupacaoApi = Omit<setorOcupacaoGET, "setorOcupacaoId"> & {
    setor_OcupacaoId?: number;
    setorOcupacaoId?: number;
};

function normalizarSetor(setor: SetorOcupacaoApi): setorOcupacaoGET {
    return {
        ...setor,
        setorOcupacaoId: setor.setorOcupacaoId ?? setor.setor_OcupacaoId ?? 0,
        gestores: setor.gestores ?? [],
    };
}

export const setorOcupacaoService2 = {
    async buscarSetorPorEmpresaId(id: number): Promise<setorOcupacaoGET[]> {
        const { data } = await api.get<SetorOcupacaoApi[]>(`SetorOcupacao/BuscarPorEmpresa?empresaId=${id}`);
        return data.map(normalizarSetor);
    },

    async buscarSetoresDeTodasEmpresas(): Promise<setorOcupacaoGET[]> {
        const { data } = await api.get<SetorOcupacaoApi[]>("SetorOcupacao");
        return data.map(normalizarSetor);
    },

    async buscarSetorPorArea(areaId: number): Promise<setorOcupacaoGET[]> {
        const { data } = await api.get<SetorOcupacaoApi[]>(`SetorOcupacao/BuscarPorArea/${areaId}`);
        return data.map(normalizarSetor);
    }
};

