export type TipoQuestaoModal = 'alternativa' | 'verdadeiro_falso' | 'dissertativa';

export interface QuestaoRespondida {
    id: string;
    enunciado: string;
    resposta: string;
    tipo?: TipoQuestaoModal;
    alternativas?: string[];
    respostaVerdadeiroFalso?: boolean;
}

export interface BlocoQuestionario {
    id: string;
    titulo: string;
    totalQuestoes: number;
    respondidas: number;
    questoes: QuestaoRespondida[];
}

export interface ItemFeedbackCandidato {
    id: string;
    autor: string;
    texto: string;
}

export type AnotacaoCandidato = ItemFeedbackCandidato;
export type ComentarioCandidato = ItemFeedbackCandidato;

export interface RedeSocialCandidato {
    nome: string;
    url: string;
}

export interface CandidatoDetalhesModal {
    nome: string;
    email?: string;
    telefone?: string;
    sobre?: string;
    redesSociais?: RedeSocialCandidato[];
    cargo?: string;
    nota?: string | number;
    idade?: string | number;
    localidade?: string;
    formacaoCurso?: string;
    formacaoInstituicao?: string;
    experiencias?: string;
    habilidades: string[];
    anotacoesEntrevistas?: AnotacaoCandidato[];
    comentarios?: ComentarioCandidato[];
    avaliacaoQuestionario: string;
    avaliacaoCurriculo: string;
    curriculoUrl?: string;
    questionarios?: BlocoQuestionario[];
}

export interface ModalDetalhesCandidatoProps {
    aberto: boolean;
    onClose: () => void;
    candidato: CandidatoDetalhesModal | null;
}

export type SecaoSobreId =
    | 'info_gerais'
    | 'habilidades'
    | 'formacao'
    | 'anotacoes'
    | 'comentarios';

export function obterInicial(nome: string): string {
    return nome.trim().charAt(0).toUpperCase() || 'C';
}