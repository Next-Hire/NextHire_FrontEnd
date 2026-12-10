import axios from "axios";
import { api } from "./api";
import { CandidatoProcessoSeletivo, Entrevista, Setor_Ocupacao } from "../@types/Home";
import { VagaRecebida } from "@/@types/vaga";
import { ProcessoSeletivo } from "@/@types/processoSeletivo";

async function listarOuVazio<T>(url: string, params?: Record<string, unknown>): Promise<T[]> {
    try {
        const response = await api.get<T[]>(url, { params });
        return response.data;
    } catch (erro) {
        if (axios.isAxiosError(erro) && erro.response?.status === 404) return [];
        throw erro;
    }
}

export const homeService = {
    listarEntrevistaPorStatus(status: boolean): Promise<Entrevista[]> {
        return listarOuVazio<Entrevista>(`Entrevista/status`, { status });
    },

    listarEntrevistasHoje(): Promise<Entrevista[]> {
        return listarOuVazio<Entrevista>(`Entrevista/hoje`);
    },

    listarVagasPorStatus(status: boolean): Promise<VagaRecebida[]> {
        return listarOuVazio<VagaRecebida>(`Vaga/status`, { status });
    },

    listarProcessoPorStatus(status: boolean): Promise<ProcessoSeletivo[]> {
        return listarOuVazio<ProcessoSeletivo>(`ProcessoSeletivo/ProcessoSeletivo/status/${status}`);
    },

    listarCandidatosPorProcesso(): Promise<CandidatoProcessoSeletivo[]> {
        return listarOuVazio<CandidatoProcessoSeletivo>(`CandidatoProcessoSeletivo`);
    },

    listarSetor(): Promise<Setor_Ocupacao[]> {
        return listarOuVazio<Setor_Ocupacao>(`SetorOcupacao`);
    },

 
    listarSetoresPorEmpresa(id: number) : Promise<Setor_Ocupacao[]> {
        return listarOuVazio<Setor_Ocupacao>(`SetorOcupacao/BuscarPorEmpresa/${id}`)
    },

    listarTodasVagas(): Promise<VagaRecebida[]> {
        return listarOuVazio<VagaRecebida>(`Vaga/vagas`);
    },

    listarVagasPorEmpresa(empresaId: number): Promise<VagaRecebida[]> {
        return listarOuVazio<VagaRecebida>(`Vaga/empresa/${empresaId}`)
    }
};