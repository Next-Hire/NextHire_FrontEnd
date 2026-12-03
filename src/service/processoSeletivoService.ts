import { api } from "./api";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { PainelProcessoSeletivoDTO } from "./candidatoProcessoSeletivoService";
export const processoSeletivoService = {
    async listagemPadrao() : Promise<lerProcessoSeletivoDTO[]> {
        const {data} = await api.get<lerProcessoSeletivoDTO[]>("ProcessoSeletivo/listagem_Total")
        return data
    },

    async BuscarPorId(id: number) : Promise<PainelProcessoSeletivoDTO>{
        const {data} = await api.get<PainelProcessoSeletivoDTO>(`CandidatoProcessoSeletivo/processoV2/${id}/painel`) //https://localhost:7232/api/v1/
     console.group(`📋 Painel Processo Seletivo #${data.processoSeletivoId} - ${data.tituloProcesso}`);
console.log("Resumo:", {
  processoSeletivoId: data.processoSeletivoId,
  vagaId: data.vagaId,
  tituloProcesso: data.tituloProcesso,
  area: data.area,
  totalCandidatos: data.totalCandidatos,
});

console.table(
  data.candidatos.map((c) => ({
    ID: c.candidatoId,
    Nome: c.nome,
    Status: c.statusRelacao,
    Progresso: c.progresso,
    Soft: c.softSkills,
    Hard: c.hardSkills,
    Situacao: c.situacao,
    Nota: c.notaGeral,
    Percentual: c.notaGeralPercentual,
    AvaliacaoIA: c.possuiAvaliacaoAgente,
    Anotacoes: c.totalAnotacoes,
  }))
);

data.candidatos.forEach((candidato) => {
  console.groupCollapsed(`👤 [${candidato.candidatoId}] ${candidato.nome} (${candidato.progresso})`);
  console.log("Dados completos:", candidato);
  if (candidato.anotacoes?.length > 0) {
    console.table(candidato.anotacoes);
  } else {
    console.log("Sem anotações.");
  }
  console.groupEnd();
});

console.log("JSON completo:", JSON.stringify(data, null, 2));
console.groupEnd();
        
        return data
    },



    
}