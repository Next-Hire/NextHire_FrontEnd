import { api } from "./api";

export const curriculoService = {
  async enviarCurriculoArquivo(candidatoId: number, arquivo: File) {
    const formData = new FormData();
    formData.append("criarDTO", arquivo);

    const { data } = await api.post(
      `/Curriculo/CriarCurriculoCandidato/candidato/${candidatoId}/arquivo`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000, // Timeout maior para extração com IA
      }
    );

    return data;
  },
};