export interface VagaHomeDTO {
    vagaId: number;
    titulo: string;
    descricao: string;
    nomeEmpresa: string;
    nomeSetor: string;
    setorId: number;
    nomeArea: string;
    areaId: number;
    localEndereco: string;
    modeloTrabalho: string;
    escalaTrabalho: string;
    remuneracao: number;
    dataAbertura: string;
    dataFechamento: string;
    tipoVaga: string;
    statusVaga: boolean | null;
    habilidades: string[];
    idiomasDesejados: string[];
    tempoExperienciaDesejado: number | null;
}
