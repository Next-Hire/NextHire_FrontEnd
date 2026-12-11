import { VagaRecebida } from "@/@types/vaga";
import { api } from "./api";

export interface CurriculoCandidatoResumo {
    curriculoCandidatoId: number;
    usuario: {
        candidatoId: number;
        nome: string;
    };
}

export const candidatoVagaService = {
    async listarVagasAbertas(): Promise<VagaRecebida[]> {
        const { data } = await api.get<VagaRecebida[]>("Vaga/status", {
            params: { status: true },
        });
        return Array.isArray(data) ? data : [];
    },

    async buscarVagaPorId(vagaId: number): Promise<VagaRecebida> {
        const { data } = await api.get<VagaRecebida>(`Vaga/${vagaId}`);
        return data;
    },

    async listarMinhasVagas(candidatoId: number): Promise<VagaRecebida[]> {
        const { data } = await api.get<VagaRecebida[]>(
            `CurriculoVaga/VagasPorCandidatoId/${candidatoId}`
        );
        return Array.isArray(data) ? data : [];
    },

async listarVagasSalvas(candidatoId: number): Promise<VagaRecebida[]> {
    try {
        const { data } = await api.get<VagaRecebida[]>(`VagaSalva/candidato/${candidatoId}`);
        return data ?? [];
    } catch (error: any) {
        if (error?.response?.status === 404) {
            return [];
        }
        throw new Error(error);
    }
},

    async salvarVaga(curriculoId: number, vagaId: number) {
        const { data } = await api.post(
            `CurriculoVaga/Salvar/curriculo/${curriculoId}/vaga/${vagaId}`
        );
        return data;
    },

    async removerVagaSalva(curriculoId: number, vagaId: number) {
        const { data } = await api.delete(
            `CurriculoVaga/RemoverSalva/curriculo/${curriculoId}/vaga/${vagaId}`
        );
        return data;
    },

    async buscarCurriculoDoCandidato(
        candidatoId: number
    ): Promise<CurriculoCandidatoResumo | null> {
        const { data } = await api.get<CurriculoCandidatoResumo[]>("Curriculo/Listagem");
        return (
            data.find((curriculo) => curriculo.usuario?.candidatoId === candidatoId) ?? null
        );
    },

    async efetuarCandidatura(curriculoId: number, vagaId: number) {
        const { data } = await api.post(
            `CurriculoVaga/EfetuarCandidatura/curriculo/${curriculoId}/vaga/${vagaId}`
        );
        return data;
    },

    async cancelarCandidatura(curriculoId: number, vagaId: number) {
        const { data } = await api.delete(
            `CurriculoVaga/CancelarCandidatura/curriculo/${curriculoId}/vaga/${vagaId}`
        );
        return data;
    },
};
