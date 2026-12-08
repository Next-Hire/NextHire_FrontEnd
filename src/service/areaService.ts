import { AreaAtualizada, AreaCadastrada, AreaRecebida } from "@/@types/areaOcupacao";
import { api } from "./api"

export const areaOcupacaoService = {
    async ListarAreaOcupacao(): Promise<AreaRecebida[]> {
        const response = await api.get(`AreaOcupacao`);
        return response.data.map((area: AreaRecebida) => ({
            ...area,
            vagasPorArea: area.vagasPorArea ?? 0,
        }));
    },

    async buscarAreaOcupacaoPorId(areaId: number): Promise<AreaRecebida> {
        const respose = await api.get(`AreaOcupacao/${areaId}`)
        return respose.data;
    },

    async buscarAreaOcupacaoPorEmpresaId(empresaId: number): Promise<AreaRecebida[]> {
        const response = await api.get(`AreaOcupacao/empresa/${empresaId}`);
        return response.data;
    },

    async buscarAreaOcupacaoPorNome(nomeArea: string): Promise<AreaRecebida[]> {
        const respose = await api.get(`AreaOcupacao/nome/${nomeArea}`)
        return respose.data;
    },

    async adicionarAreaOcupacao(areaCadastrada: AreaCadastrada) {
        const response = await api.post(`AreaOcupacao/`, areaCadastrada);
        return response.data;
    },
    
    async atualizarAreaOcupacao(areaId: number, areaAtualizada: AreaAtualizada) {
        const response = await api.put(`AreaOcupacao/${areaId}`, areaAtualizada);
        return response.data;
    },

    async removerAreaOcupacao(areaId: number) {
        const respose = await api.delete(`AreaOcupacao/${areaId}`)
        return respose.data;
    }
}