export interface CandidatoEntrevista {
    candidatoId: number;
    nomeCandidato: string;
    email: string;
    telefone: string;
    idade: number;
    localizacao: string;
    descricao: string;
    contatos: string[];
}

export interface Entrevista {
    entrevistaId: number;
    tituloEntrevista: string;
    dataInicio: string | null;
    dataEncerra: string | null;
    statusEntrevista: boolean;
    processoSeletivoId: number;
    listaCandidatos: CandidatoEntrevista[];
}


export interface Setor_Ocupacao {
    setorOcupacaoId: number;
    nomeSetor: string;
}

// Status da relação candidato/processo seletivo retornado pelo backend.
export type StatusRelacaoCandidato = "avanca" | "nao_avanca" | "considera";

export interface CandidatoProcessoSeletivo {
    processoSeletivoId: number;
    nomeProcesso: string;
    candidatoId: number;
    nomeCandidato: string;
    statusRelacao: StatusRelacaoCandidato;
}


export interface DadosGraficoCandidatos {
    emAnalise: number;
    avancaram: number;
    naoAvancaram: number;
    total: number;
}
