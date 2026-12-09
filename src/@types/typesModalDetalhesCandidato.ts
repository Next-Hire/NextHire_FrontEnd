import { QuestionarioAgrupadoDTO } from "./consumoModalCandidato";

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
    questionarioGrupos?: QuestionarioAgrupadoDTO[];
    classificacoesRespondidas?: string[];
    loadingQuestionario?: boolean;
    erroQuestionario?: string | null;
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

type RespostaItemApi = QuestionarioAgrupadoDTO['respostas'][number];

function mapearTipoQuestao(
    tipo: string | number,
    label?: string
): TipoQuestaoModal {
    const texto = String(label || tipo).toLowerCase();
    if (texto.includes('verdadeiro') || texto.includes('falso')) {
        return 'verdadeiro_falso';
    }
    if (texto.includes('dissertativa')) {
        return 'dissertativa';
    }
    return 'alternativa';
}

function extrairRespostaVerdadeiroFalso(valor: unknown): boolean | undefined {
    if (typeof valor === 'boolean') return valor;
    if (typeof valor === 'string') {
        const normalizado = valor.trim().toLowerCase();
        if (normalizado === 'true' || normalizado === 'verdadeiro') return true;
        if (normalizado === 'false' || normalizado === 'falso') return false;
    }
    if (typeof valor === 'object' && valor !== null) {
        const obj = valor as Record<string, unknown>;
        if (typeof obj.resposta === 'boolean') return obj.resposta;
        if (typeof obj.valor === 'boolean') return obj.valor;
    }
    return undefined;
}

function resolverAlternativaPorId(
    id: number,
    alternativas?: RespostaItemApi['alternativas']
): string {
    const encontrada = alternativas?.find((alt) => alt.alternativaId === id);
    return encontrada ? encontrada.textoAlternativa : String(id);
}

function formatarBooleanoComAlternativas(
  valor: boolean,
  alternativas?: RespostaItemApi["alternativas"],
): string {
  const textos = alternativas?.map((a) => a.textoAlternativa.trim()) ?? [];
  const temSimNao = textos.some((t) => t.toLowerCase() === "sim");

  if (temSimNao) {
    return valor ? "Sim" : "Não";
  }

  return valor ? "Verdadeiro" : "Falso";
}

function formatarRespostaApi(item: RespostaItemApi): string {
  const valor = item.respostaCandidato;

  if (valor === null || valor === undefined) return "Sem resposta";
  if (typeof valor === "boolean") {
    return formatarBooleanoComAlternativas(valor, item.alternativas);
  }
  if (typeof valor === "string") return valor.trim() || "Sem resposta";
  if (typeof valor === "number") {
    return resolverAlternativaPorId(valor, item.alternativas);
  }

  if (Array.isArray(valor)) {
    if (valor.length === 0) return "Sem resposta";
    return valor
      .map((v) =>
        typeof v === "number"
          ? resolverAlternativaPorId(v, item.alternativas)
          : String(v),
      )
      .join(" • ");
  }

  if (typeof valor === "object") {
    const obj = valor as Record<string, unknown>;

    // Múltipla escolha: { respostas: ["...", "..."] }
    if (Array.isArray(obj.respostas)) {
      const lista = obj.respostas
        .map((r) => (typeof r === "string" ? r.trim() : String(r)))
        .filter(Boolean);
      return lista.length > 0 ? lista.join(" • ") : "Sem resposta";
    }

    // Dissertativa ou Única escolha: { resposta: "..." }
    if (typeof obj.resposta === "string") {
      return obj.resposta.trim() || "Sem resposta";
    }

    // Verdadeiro ou Falso: { resposta: true | false }
    if (typeof obj.resposta === "boolean") {
      return formatarBooleanoComAlternativas(obj.resposta, item.alternativas);
    }

    if (typeof obj.texto === "string") return obj.texto;
    if (typeof obj.valor === "string") return obj.valor;
    if (typeof obj.alternativaId === "number") {
      return resolverAlternativaPorId(obj.alternativaId, item.alternativas);
    }
  }

  return String(valor);
}

export function mapearGruposParaBlocos(
    grupos: QuestionarioAgrupadoDTO[]
): BlocoQuestionario[] {
    return grupos.map((grupo) => ({
        id: String(grupo.classificacao),
        titulo: grupo.classificacaoLabel,
        totalQuestoes: grupo.respostas.length,
        respondidas: grupo.totalRespondidas,
        questoes: grupo.respostas.map((item) => ({
            id: String(item.questaoId),
            enunciado: item.textoQuestao,
            resposta: formatarRespostaApi(item),
            tipo: mapearTipoQuestao(item.tipoQuestao, item.tipoQuestaoLabel),
            alternativas: item.alternativas?.map((alt) => alt.textoAlternativa),
            respostaVerdadeiroFalso: extrairRespostaVerdadeiroFalso(
                item.respostaCandidato
            ),
        })),
    }));
}