import { anotacaoPOST } from "@/@types/anotacao";
import { api } from "./api";

export const anotacaoService = {
    async postarAnotacao(dados: anotacaoPOST) {
        const {data} = await api.post("Anotacao", dados)
        return data
    }
}