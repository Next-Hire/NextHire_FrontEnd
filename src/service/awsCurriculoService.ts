import { api } from "./api";

export interface CurriculoConvertidoDTO {
  arquivoKey?: string;
  nomeCompleto?: string;
  email?: string;
  telefone?: string;
  endereco?: string;
  resumoProfissional?: string;
  habilidades?: string[];
}

export interface LerCurriculoCandidatoDTO {
  curriculoCandidatoId: number;
  usuario: {
    candidatoId: number;
    nome: string;
  };
  curriculoConvertido: CurriculoConvertidoDTO | null;
}

export const curriculoService = {
  async buscarPorCandidatoId(candidatoId: number): Promise<LerCurriculoCandidatoDTO | null> {
    const { data } = await api.get<LerCurriculoCandidatoDTO>(
      `/Curriculo/buscarPorCandidatoId/${candidatoId}`
    );
    return data;
  },

  async enviarCurriculoArquivo(candidatoId: number, arquivo: File) {
    const formData = new FormData();
    formData.append("criarDTO", arquivo);

    const { data } = await api.post(
      `/Curriculo/CriarCurriculoCandidato/candidato/${candidatoId}/arquivo`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000,
      }
    );

    return data;
  },

  async obterLinkDownloadPorCandidato(candidatoId: number): Promise<string> {
    const { data } = await api.get<string>(
      `/Curriculo/BaixarCurriculo/candidato/${candidatoId}`
    );
    return data;
  },

  async obterLinkVisualizacaoPorCandidato(candidatoId: number): Promise<string> {
    const { data } = await api.get<string>(
      `/Curriculo/VisualizarCurriculo/candidato/${candidatoId}`
    );
    return data;
  },
};