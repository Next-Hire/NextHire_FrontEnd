import { empresaPOST, empresaRecebida } from "@/@types/empresa";
import { api } from "./api";

export const empresaService = {
    async listarEmpresas(): Promise<empresaRecebida[]> {
        const { data } = await api.get<empresaRecebida[]>("Empresa");
        return data;
    },

    async adicionarEmpresa(dados: empresaPOST): Promise<empresaRecebida> {
        const { data } = await api.post<empresaRecebida>("Empresa", {
            nome: dados.nome.trim(),
        });
        return data;
    },
};