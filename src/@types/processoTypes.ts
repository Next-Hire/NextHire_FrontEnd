export type tipoPrioridade = `Prioridade Alta` | `Prioridade Baixa` | `Prioridade Média`
export interface lerProcessoSeletivoDTO {
    processoSeletivoId: number,
    tituloProcesso: string,
    dataAbertura: Date,
    dataFechamento: Date,
    vagaId: number,
    nomeVaga: string,
    empresaId: number,
    nomeEmpresa: string,
    tipoPrioridade: tipoPrioridade,
    nomeSetor: string,
    nomeGestor: string,
    totalCandidatos: number
    statusProcessoSeletivo: string
}
 