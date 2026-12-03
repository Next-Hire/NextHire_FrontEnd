import type { EntrevistaEvento, TipoEntrevista } from '@/@types/entrevistaTypes';

export const HORARIOS_GRADE = [
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
];

export const ESTILO_TIPO: Record<
    TipoEntrevista,
    { classe: string; label: string; badgeCor: string }
> = {
    'Final com Gestor': {
        classe: 'bg-blue-950 text-blue-100 border-l-4 border-blue-100',
        label: 'Entrevista com Gestor',
        badgeCor: 'bg-blue-950 text-white',
    },
    'Comportamental / RH': {
        classe: 'bg-blue-100 text-blue-950 border-l-4 border-blue-950',
        label: 'Triagem RH',
        badgeCor: 'bg-blue-100 text-blue-950',
    },
    'Técnica': {
        classe: 'bg-blue-100 text-blue-950 border-l-4 border-blue-950',
        label: 'Entrevista Técnica',
        badgeCor: 'bg-blue-100 text-blue-950',
    },
};

export function paraMinutos(horario: string): number {
    const [horas, minutos] = horario.split(':').map(Number);
    return horas * 60 + (minutos || 0);
}

export function calcularEstiloDuracao(horarioInicio: string, horarioFim: string) {
    const inicioMin = paraMinutos(horarioInicio);
    const fimMin = paraMinutos(horarioFim);
    const duracaoMin = Math.max(30, fimMin - inicioMin);
    const offsetMinutosNaHora = inicioMin % 60;

    const topPercent = (offsetMinutosNaHora / 60) * 100;
    const heightPercent = (duracaoMin / 60) * 100;

    return {
        top: `calc(${topPercent}% + 2px)`,
        height: `calc(${heightPercent}% - 4px)`,
    };
}

export function obterAvaliador(entrevista: EntrevistaEvento): string {
    const avaliadores = [entrevista.gestor, entrevista.analista].filter(
        (nome): nome is string => Boolean(nome) && nome !== 'Não atribuído'
    );

    return avaliadores.length > 0 ? avaliadores.join(' / ') : 'Não atribuído';
}