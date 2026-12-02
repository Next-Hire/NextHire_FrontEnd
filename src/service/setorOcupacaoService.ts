import { setorOcupacaoGET } from "@/@types/setorOcupacaoTypes";
import { api } from "./api";

export const setorOcupacaoService = {
    async buscarSetorPorEmpresaId(id: number): Promise<setorOcupacaoGET[]> {
        const { data } = await api.get<setorOcupacaoGET[]>(`SetorOcupacao/BuscarPorEmpresa/${id}`);
        return data;
    },

    async buscarSetoresDeTodasEmpresas(): Promise<setorOcupacaoGET[]> {
        const { data } = await api.get<setorOcupacaoGET[]>("SetorOcupacao");
        return data;
    },

    async buscarSetorPorArea(areaId: number): Promise<setorOcupacaoGET[]> {
        const { data } = await api.get<setorOcupacaoGET[]>(`SetorOcupacao/BuscarPorArea/${areaId}`);
        return data;
    }
};

