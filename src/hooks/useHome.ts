
import { useEffect, useState } from "react";
import { Entrevista, Setor_Ocupacao } from "@/@types/Home";
import { VagaRecebida } from "@/@types/vaga";
import { ProcessoSeletivo } from "@/@types/processoSeletivo";
import { homeService } from "@/service/homeService";

export function useHome() {
    const [entrevistas, setEntrevistas] = useState<Entrevista[]>([]);
    const [entrevistasHoje, setEntrevistasHoje] = useState<Entrevista[]>([]);
    const [vagas, setVagas] = useState<VagaRecebida[]>([]);
    const [todasVagas, setTodasVagas] = useState<VagaRecebida[]>([]);
    const [processosSeletivos, setProcessosSeletivos] = useState<ProcessoSeletivo[]>([]);
    const [setor, setSetor] = useState<Setor_Ocupacao[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function carregarDados() {
            const resultados = await Promise.allSettled([
                homeService.listarEntrevistaPorStatus(true),
                homeService.listarEntrevistasHoje(),
                homeService.listarVagasPorStatus(true),
                homeService.listarTodasVagas(),
                homeService.listarProcessoPorStatus(true),
                homeService.listarSetor(),
            ]);

            const [
                resEntrevistas,
                resEntrevistasHoje,
                resVagas,
                resTodasVagas,
                resProcessos,
                resSetor,
            ] = resultados;

            if (resEntrevistas.status === "fulfilled") {
                setEntrevistas(resEntrevistas.value);
            } else {
                console.error("Erro ao carregar entrevistas:", resEntrevistas.reason);
            }

            if (resEntrevistasHoje.status === "fulfilled") {
                setEntrevistasHoje(resEntrevistasHoje.value);
            } else {
                console.error("Erro ao carregar entrevistas de hoje:", resEntrevistasHoje.reason);
            }

            if (resVagas.status === "fulfilled") {
                setVagas(resVagas.value);
            } else {
                console.error("Erro ao carregar vagas abertas:", resVagas.reason);
            }

            if (resTodasVagas.status === "fulfilled") {
                setTodasVagas(resTodasVagas.value);
            } else {
                console.error("Erro ao carregar todas as vagas:", resTodasVagas.reason);
            }

            if (resProcessos.status === "fulfilled") {
                setProcessosSeletivos(resProcessos.value);
            } else {
                console.error("Erro ao carregar processos seletivos:", resProcessos.reason);
            }

            if (resSetor.status === "fulfilled") {
                setSetor(resSetor.value);
            } else {
                console.error("Erro ao carregar setores:", resSetor.reason);
            }

            setLoading(false);
        }

        carregarDados();
    }, []);

    return {
        entrevistas,
        entrevistasHoje,
        vagas,
        todasVagas,
        processosSeletivos,
        setor,

        totalEntrevistas: entrevistas.length,
        totalEntrevistasHoje: entrevistasHoje.length,
        totalVagas: vagas.length,
        totalProcessos: processosSeletivos.length,

        loading,
    };
}
