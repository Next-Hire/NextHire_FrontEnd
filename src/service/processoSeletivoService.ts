import { api } from "./api";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { PainelProcessoSeletivoDTO } from "@/@types/candidatoProcessoSeletivo";
export const processoSeletivoService = {
    async listagemPadrao() : Promise<lerProcessoSeletivoDTO[]> {
        const {data} = await api.get<lerProcessoSeletivoDTO[]>("ProcessoSeletivo/listagem_Total")
        return data
    },

    async listagemProcessoSeletivoPorEmpresa(empresaId: number) : Promise<lerProcessoSeletivoDTO[]> {
        const {data} = await api.get<lerProcessoSeletivoDTO[]>(`ProcessoSeletivo/Empresa/${empresaId}`)
        return data
    },

    async BuscarPorId(id: number) : Promise<PainelProcessoSeletivoDTO> {
        const {data} = await api.get<PainelProcessoSeletivoDTO>(`CandidatoProcessoSeletivo/processoV2/${id}/painel`)
        return data
    },

    async buscarPorEmpresaId(empresaId: number): Promise<PainelProcessoSeletivoDTO> {
        const{data} = await api.get<PainelProcessoSeletivoDTO>(`ProcessoSeletivo/Empresa/${empresaId}`)
        return data
    }
}