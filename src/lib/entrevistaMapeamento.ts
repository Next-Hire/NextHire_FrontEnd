import { addHours, format, isValid, parseISO } from "date-fns";
import {
    EntrevistaApiDTO_Resumida,
    EntrevistaEvento,
} from "@/@types/entrevistaTypes";

function obterIniciais(nome: string): string {
    return nome
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((parte) => parte[0]?.toUpperCase() ?? "")
        .join("");
}

export function normalizarUrl(link?: string): string {
    if (!link) return "";
    return link.startsWith("http://") || link.startsWith("https://")
        ? link
        : `https://${link}`;
}

function parseDataSegura(valor?: string | null, fallback?: Date): Date {
    if (!valor) return fallback ?? new Date();
    // Remove o "Z" para interpretar como horário local em vez de converter de UTC (-3h)
    const semUtc = valor.replace(/Z$/i, "");
    const parsed = parseISO(semUtc);
    if (isValid(parsed)) return parsed;

    const native = new Date(semUtc);
    return isValid(native) ? native : (fallback ?? new Date());
}

export function mapearEntrevistaResumida(
    dto: EntrevistaApiDTO_Resumida
): EntrevistaEvento {
    const dataInicio = parseDataSegura(dto.dataInicio);
    const dataEncerra = parseDataSegura(dto.dataEncerra, addHours(dataInicio, 1));

    const candidatos = dto.listaCandidatos ?? [];
    const primeiroNome = candidatos[0]?.nomeCandidato ?? "Sem candidato";
    const candidatoPrincipal =
        candidatos.length > 1
            ? `${primeiroNome} (+${candidatos.length - 1})`
            : primeiroNome;

    return {
        id: dto.entrevistaId,
        processoSeletivoId: dto.processoSeletivoId,
        titulo: dto.tituloEntrevista,
        candidatoPrincipal,
        candidatos,
        iniciais: obterIniciais(primeiroNome),
        gestor: dto.entrevistador?.nomeGestor ?? "Não atribuído",
        analista: dto.analista?.nomeAnalistaRh ?? "Não atribuído",
        tipoId: dto.tipoEntrevistaId,
        tipo: dto.nomeTipoEntrevista,
        dataInicio,
        dataEncerra,
        nomeProcesso: dto.nomeProcesso,
        horarioInicio: format(dataInicio, "HH:mm"),
        horarioFim: format(dataEncerra, "HH:mm"),
        linkMeet: normalizarUrl(dto.linkEntrevista),
        isOnce: dto.isOnce,
    };
}