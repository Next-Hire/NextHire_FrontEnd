import { api } from "./api";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
export const processoSeletivoService = {
    async listagemPadrao() : Promise<lerProcessoSeletivoDTO[]> {
        const {data} = await api.get<lerProcessoSeletivoDTO[]>("ProcessoSeletivo/listagem_Total")
        return data
    }
}