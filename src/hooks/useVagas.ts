import { VagaCadastrada, VagaRecebida } from "@/@types/vaga";
import { vagaService } from "@/service/vagaService";
import { useEffect, useState } from "react";

export function useVagas() {
    const [vagas, setVagas] = useState<VagaRecebida[]>([]);
    const [vagaBuscada, setVagaBuscada] = useState<VagaRecebida | null>(null);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>("");
    const [numeroVagas, setNumeroVagas] = useState<number>(0);
    const [enviandoVaga, setEnviandoVaga] = useState(false);
    const [mensagemEnvio, setMensagemEnvio] = useState<string | null>(null);

    async function carregarVagas() {
        try {
            setCarregando(true);
            setErro(null);

            const data = await vagaService.listarVagasPorEmpresa(1);

            if (!Array.isArray(data))
                setVagas([]);

            setNumeroVagas(data.length);
            setVagas(data);
        } catch (error: any) {
            setErro(error.response?.data);
            console.error("Erro ao carregar vagas", error);
        } finally {
            setCarregando(false);
        }
    };
    
    async function obterVagaPorId(vagaId: number) {
        try {
            setCarregando(true);
            setErro(null);

            const data = await vagaService.buscarPorId(vagaId);

            setVagaBuscada(data);
        } catch (error: any) {
            setErro(error.response?.data);
            console.error("Erro ao carregar vagas", error);
        } finally {
            setCarregando(false);
        }
    };

    function filtrarVagas(termo?: string, areaId?: number, prioridade?: string) {
        return vagas.filter((vaga) => {
            const bateTermo = !termo || vaga.titulo.toLocaleLowerCase().includes(termo.toLocaleLowerCase());
            const bateSetor = !areaId || vaga.areaId == areaId;
            const batePrioridade = !prioridade || prioridade === "Todos" || vaga.nivelPrioridade.toLowerCase().includes(prioridade.toLowerCase());

            return bateTermo && bateSetor && batePrioridade;
        })
    };

    async function cadastrarVagas(vagaAdiciona: VagaCadastrada){
        try {
            setCarregando(true);
            setErro(null);
            const data = await vagaService.cadastrarVagas(vagaAdiciona);
            return data;
        } catch (error: any) {
            setErro(error.response?.data)
        }
    };

    async function enviarVagaParaGestores(vagaId: number) {
        try {
            setEnviandoVaga(true);
            setErro(null);
            setMensagemEnvio(null);

            const data = await vagaService.enviarVagaParaGestores(vagaId);
            setMensagemEnvio(data.mensagem);
            return data;
        } catch (error: any) {
            setErro(error.response?.data ?? "Erro ao enviar a vaga para os gestores.");
        } finally {
            setEnviandoVaga(false);
        }
    };

    useEffect(() => {
        carregarVagas();
        filtrarVagas();
    }, []);

    return {
        //? Variaveis
        numeroVagas,
        vagaBuscada,
        vagas,
        carregando,
        erro,
        enviandoVaga,
        mensagemEnvio,

        //? Funcoes
        obterVagaPorId,
        filtrarVagas,
        cadastrarVagas,
        enviarVagaParaGestores,
    };
}
