import { VagaAtualizada, VagaCadastrada, VagaFormulario, VagaHomeDTO, VagaRecebida } from "@/@types/vaga";
import { api } from "./api";

export interface VagaCadastroResposta {
    mensagem: string;
    vagaId: number;
}

export const vagaService = {

        async listarVagasAbertas(): Promise<VagaHomeDTO[]> {
        try {
            const { data } = await api.get<VagaHomeDTO[]>("Vaga/status", {
                params: { status: true },
            });

            return Array.isArray(data) ? data : [];
        } catch (error: any) {
            // O back-end responde 404 quando ainda não existem vagas abertas.
            if (error?.response?.status === 404) return [];
            throw error;
        }
    },

    async listarVagas(): Promise<VagaRecebida[]> {
        const response = await api.get<VagaRecebida[]>("Vaga/vagas");
        console.log(response.data)
        return response.data;
    },

    async listarVagasPorEmpresa(empresaId: number): Promise<VagaRecebida[]> {
        const response = await api.get<VagaRecebida[]>(`Vaga/empresa/${empresaId}`);
        return response.data;
    },

    async listarVagasPorSetor(setorId: number): Promise<VagaRecebida[]> {
        const response = await api.get<VagaRecebida[]>(`Vaga/setor/${setorId}`);
        return response.data;
    },

    async listarVagasPorStatus(status: boolean): Promise<VagaRecebida[]> {
        const response = await api.get<VagaRecebida[]>(`Vaga/status?status=${status}`);
        return response.data;
    },

    async listarVagasPorTitulo(tituloVaga: string): Promise<VagaRecebida[]> {
        const response = await api.get<VagaRecebida[]>(`Vaga/titulo?titulo=${encodeURIComponent(tituloVaga)}`);
        return response.data;
    },

    async buscarPorId(vagaId: number): Promise<VagaRecebida> {
        const response = await api.get<VagaRecebida>(`Vaga/${vagaId}`);
        return response.data;
    },

    async cadastrarVagas(vaga: VagaCadastrada): Promise<VagaCadastroResposta> {
        const response = await api.post<VagaCadastroResposta>(`Vaga`, {
            analistaId: vaga.analistaRh,
            ...this.paraApi(vaga),
        });
        return response.data;
    },

    async atualizarVaga(vaga: VagaAtualizada, vagaId: number): Promise<string> {
        const response = await api.patch<string>(`Vaga/${vagaId}`, {
            analistaRh: vaga.analistaRh,
            ...this.paraApi(vaga),
        });
        return response.data;
    },

    paraApi(vaga: VagaFormulario) {
        return {
            titulo: vaga.titulo,
            setorOcupacaoId: vaga.setorOcupacaoId,
            dataFechamento: vaga.dataFechamento,
            descricao: vaga.descricao,
            empresaId: vaga.empresaId,
            idiomasDesejados: vaga.idiomasDesejados,
            remuneracao: vaga.remuneracao,
            nivelPrioridade: vaga.nivelPrioridade,
            tipoVaga: vaga.tipoVaga,
            tempoExperienciaDesejado: vaga.tempoExperienciaDesejado,
            cargo: vaga.cargo,
            localEndereco: vaga.localEndereco,
            regimeContratual: vaga.regimeContratual,
            escalaTrabalho: vaga.escalaTrabalho,
            modeloTrabalho: vaga.modeloTrabalho,
            gestoresIds: vaga.gestoresIds,
            habilidades: vaga.habilidades,
        };
    },

    async removerVaga(vagaId: number): Promise<string>{
        const response = await api.delete(`Vaga/${vagaId}`);
        return response.data.message;
    },

    async enviarVagaParaGestores(vagaId: number): Promise<{ mensagem: string; enviados: number }> {
        const response = await api.post(`Vaga/${vagaId}/enviar-gestores`, null, { timeout: 60000 });
        return response.data;
    },

    async baixarVagaPdf(vagaId: number): Promise<Blob> {
        const response = await api.get(`Vaga/${vagaId}/pdf`, {
            responseType: "blob",
            timeout: 60000
        });
        return response.data;
    }
}