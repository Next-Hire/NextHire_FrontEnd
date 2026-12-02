export interface ProcessoSeletivo {
    processoSeletivoId: number,
    tituloProcesso: string,
    dataAbertura: string,
    dataFechamento: string,
    statusProcessoSeletivo: "Ativo" | "Inativo",
    vagaId: number,
    nomeVaga: string,
    empresaId: number,
    nomeEmpresa: string,
}