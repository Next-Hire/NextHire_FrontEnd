import { ItemCandidatoPainelDTO } from "@/service/candidatoProcessoSeletivoService";

export type CandidatoComPosicao = ItemCandidatoPainelDTO & {
  posicao: number;
};

export type TipoFiltro = "Geral" | "Hard-skill" | "Soft-skill" | "Situacao";

export const DESCRICAO_FILTRO: Record<TipoFiltro, string> = {
  Geral: "Ordenado por compatibilidade geral com a vaga",
  "Hard-skill": "Ordenado por maior nota em Hard-skill",
  "Soft-skill": "Ordenado por maior nota em Soft-skill",
  Situacao: "Ordenado por maior nota em Situação",
};

export function normalizarTexto(texto?: string | null): string {
  return (texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function obterNotaPorFiltro(
  candidato: ItemCandidatoPainelDTO,
  filtro: TipoFiltro,
): number | null {
  switch (filtro) {
    case "Hard-skill":
      return candidato.hardSkills;
    case "Soft-skill":
      return candidato.softSkills;
    case "Situacao":
      return candidato.situacao;
    case "Geral":
    default:
      return candidato.notaGeralPercentual;
  }
}

export function obterInicial(nome?: string): string {
  if (!nome?.trim()) return "";
  return nome.trim()[0].toUpperCase();
}

export function obterDadosNotaCard(
  candidato: ItemCandidatoPainelDTO,
  filtro: TipoFiltro,
) {
  const notaExibida = obterNotaPorFiltro(candidato, filtro);

  const possuiAlgumaNota =
    candidato.possuiAvaliacaoAgente ||
    candidato.hardSkills !== null ||
    candidato.softSkills !== null ||
    candidato.situacao !== null;

  const possuiNotaNoFiltro =
    filtro === "Geral"
      ? possuiAlgumaNota && notaExibida !== null
      : notaExibida !== null;

  const avaliacaoParcial =
    !candidato.possuiAvaliacaoAgente && possuiNotaNoFiltro;

  return { notaExibida, possuiNotaNoFiltro, avaliacaoParcial };
}