import { useEffect, useMemo, useState } from "react";
import { isValid, parseISO, startOfDay, subMonths, subYears } from "date-fns";
import { CandidatoProcessoSeletivo, DadosGraficoCandidatos, Entrevista, Setor_Ocupacao } from "@/@types/Home";
import { VagaRecebida } from "@/@types/vaga";
import { ProcessoSeletivo } from "@/@types/processoSeletivo";
import { homeService } from "@/service/homeService";
import type { SetorVagasData } from "@/components/graficos/graficoVagas";
import { useAuth } from "@/context/AuthContext";

export type PeriodoHome = "todo" | "mes" | "3meses" | "6meses" | "ano";

export const OPCOES_PERIODO: { value: PeriodoHome; label: string }[] = [
    { value: "todo", label: "Todo o período" },
    { value: "mes", label: "Último mês" },
    { value: "3meses", label: "Últimos 3 meses" },
    { value: "6meses", label: "Últimos 6 meses" },
    { value: "ano", label: "Último ano" },
];
export const PERIODO_PADRAO: PeriodoHome = "todo";

export const ID_GERAL = "geral";

export interface LinhaGraficoVagas extends SetorVagasData {
    id: string;
}

function paraDataLocal(valor?: string | Date | null): Date | null {
    if (!valor) return null;
    const data = typeof valor === "string" ? parseISO(valor.replace(/Z$/, "")) : valor;
    return isValid(data) ? data : null;
}

function inicioDoPeriodo(periodo: PeriodoHome): Date | null {
    const hoje = startOfDay(new Date());
    switch (periodo) {
        case "mes": return subMonths(hoje, 1);
        case "3meses": return subMonths(hoje, 3);
        case "6meses": return subMonths(hoje, 6);
        case "ano": return subYears(hoje, 1);
        default: return null;
    }
}

function dentroDoPeriodo(data: Date | null, inicio: Date | null): boolean {
    return inicio === null || (data !== null && data >= inicio);
}


export function useHome() {
    const{empresaId} = useAuth()
 
    const [entrevistasAtivas, setEntrevistasAtivas] = useState<Entrevista[]>([]);
    const [entrevistasHoje, setEntrevistasHoje] = useState<Entrevista[]>([]);

    const [vinculosCandidatos, setVinculosCandidatos] = useState<CandidatoProcessoSeletivo[]>([]);

    const [erroCandidatos, setErroCandidatos] = useState(false);

    const [vagasAbertas, setVagasAbertas] = useState<VagaRecebida[]>([]);
    const [todasVagas, setTodasVagas] = useState<VagaRecebida[]>([]);
    const [processosAtivos, setProcessosAtivos] = useState<ProcessoSeletivo[]>([]);
    const [setor, setSetor] = useState<Setor_Ocupacao[]>([]);
    
    const [periodo, setPeriodo] = useState<PeriodoHome>(PERIODO_PADRAO);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ativo = true;

        async function carregarDados() {
            const [
                resEntrevistas,
                resEntrevistasHoje,
                resVagas,
                resTodasVagas,
                resProcessos,
                resSetor,
                resCandidatos,
            ] = await Promise.allSettled([
                homeService.listarEntrevistaPorStatus(true),
                homeService.listarEntrevistasHoje(),
                homeService.listarVagasPorStatus(true),
                homeService.listarVagasPorEmpresa(Number(empresaId)),
                homeService.listarProcessoPorStatus(true),
                homeService.listarSetoresPorEmpresa(Number(empresaId)),
                homeService.listarCandidatosPorProcesso(),
            ]);

            if (!ativo) return;

            if (resEntrevistas.status === "fulfilled") setEntrevistasAtivas(resEntrevistas.value);
            else console.error("Erro ao carregar entrevistas:", resEntrevistas.reason);

            if (resEntrevistasHoje.status === "fulfilled") setEntrevistasHoje(resEntrevistasHoje.value);
            else console.error("Erro ao carregar entrevistas de hoje:", resEntrevistasHoje.reason);

            if (resVagas.status === "fulfilled") setVagasAbertas(resVagas.value);
            else console.error("Erro ao carregar vagas abertas:", resVagas.reason);

            if (resTodasVagas.status === "fulfilled") setTodasVagas(resTodasVagas.value);
            else console.error("Erro ao carregar todas as vagas:", resTodasVagas.reason);

            if (resProcessos.status === "fulfilled") setProcessosAtivos(resProcessos.value);
            else console.error("Erro ao carregar processos seletivos:", resProcessos.reason);

            if (resSetor.status === "fulfilled") setSetor(resSetor.value);
            else console.error("Erro ao carregar setores:", resSetor.reason);

            if (resCandidatos.status === "fulfilled") {
                setVinculosCandidatos(resCandidatos.value);
                setErroCandidatos(false);
            } else {
                console.error("Erro ao carregar vínculos de candidatos:", resCandidatos.reason);
                setErroCandidatos(true);
            }

            setLoading(false);
        }

        carregarDados();
        return () => {
            ativo = false;
        };
    }, [empresaId]);

    const inicio = useMemo(() => inicioDoPeriodo(periodo), [periodo]);

    const vagas = useMemo(
        () => vagasAbertas.filter((v) => dentroDoPeriodo(paraDataLocal(v.dataAbertura), inicio)),
        [vagasAbertas, inicio]
    );

    const processosSeletivos = useMemo(
        () => processosAtivos.filter((p) => dentroDoPeriodo(paraDataLocal(p.dataAbertura), inicio)),
        [processosAtivos, inicio]
    );

    const entrevistas = useMemo(
        () => entrevistasAtivas.filter((e) => dentroDoPeriodo(paraDataLocal(e.dataInicio), inicio)),
        [entrevistasAtivas, inicio]
    );

    const setorPorVagaId = useMemo(() => {
        const base = todasVagas.length > 0 ? todasVagas : vagasAbertas;
        return new Map<number, number>(base.map((v) => [v.vagaId, v.setorId]));
    }, [todasVagas, vagasAbertas]);

    const setorPorProcessoId = useMemo(
        () => new Map<number, number | undefined>(
            processosAtivos.map((p) => [p.processoSeletivoId, setorPorVagaId.get(p.vagaId)])
        ),
        [processosAtivos, setorPorVagaId]
    );

    const dadosGraficoVagas = useMemo<LinhaGraficoVagas[]>(() => {
        const porSetor: LinhaGraficoVagas[] = setor.map((s) => {
            const idSetor = s.setorOcupacaoId;

            return {
                id: String(idSetor),
                setor: s.nomeSetor,
                vagasAbertas: vagas.filter((v) => v.setorId === idSetor).length,
                processoAndamento: processosSeletivos.filter(
                    (p) => setorPorVagaId.get(p.vagaId) === idSetor
                ).length,
                entrevistas: entrevistas.filter(
                    (e) => setorPorProcessoId.get(e.processoSeletivoId) === idSetor
                ).length,
            };
        });

        return [
            {
                id: ID_GERAL,
                setor: "Geral",
                vagasAbertas: vagas.length,
                processoAndamento: processosSeletivos.length,
                entrevistas: entrevistas.length,
            },
            ...porSetor,
        ];
    }, [setor, vagas, processosSeletivos, entrevistas, setorPorVagaId, setorPorProcessoId]);

    const dadosGraficoCandidatos = useMemo<DadosGraficoCandidatos>(() => {
        const emAnalise = vinculosCandidatos.filter(
            (item) => item.statusRelacao === "considera"
        ).length;
        const avancaram = vinculosCandidatos.filter(
            (item) => item.statusRelacao === "avanca"
        ).length;
        const naoAvancaram = vinculosCandidatos.filter(
            (item) => item.statusRelacao === "nao_avanca"
        ).length;

        return {
            emAnalise,
            avancaram,
            naoAvancaram,
            total: emAnalise + avancaram + naoAvancaram,
        };
    }, [vinculosCandidatos]);

    return {
        entrevistas,
        entrevistasHoje,
        entrevistasCalendario: entrevistasAtivas,
        dadosGraficoCandidatos,
        erroCandidatos,
        vagas,
        todasVagas,
        processosSeletivos,
        setor,
        dadosGraficoVagas,

        periodo,
        setPeriodo,

        totalEntrevistas: entrevistas.length,
        totalEntrevistasHoje: entrevistasHoje.length,
        totalVagas: vagas.length,
        totalProcessos: processosSeletivos.length,

        loading,
    };
}