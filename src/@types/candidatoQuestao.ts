export interface AlternativaCandidato {
    alternativaId: number;
    textoAlternativa: string;
}

export interface QuestaoCandidato {
    questaoId: number;
    textoQuestao: string;
    vagaId: number;
    tipoQuestao: string;
    classificacaoQuestao?: string | null;
    alternativas: AlternativaCandidato[];
}

export interface RespostaQuestaoPayload {
    resposta?: string | boolean | null;
    respostas?: string[] | null;
}

export interface CriarCandidatoQuestaoDTO {
    questaoId: number;
    candidatoId: number;
    respostaQuestao: RespostaQuestaoPayload;
}

export interface RespostaCandidatoQuestao {
    questaoId: number;
    textoQuestao: string;
    tipoQuestao: string;
    candidatoId: number;
    nomeCandidato?: string | null;
    respostaQuestao?: RespostaQuestaoPayload | null;
    alternativas: AlternativaCandidato[];
}
