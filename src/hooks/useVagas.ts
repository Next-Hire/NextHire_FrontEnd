import { VagaCadastrada, VagaRecebida } from "@/@types/vaga";
import { useAuth } from "@/context/AuthContext";
import { vagaService } from "@/service/vagaService";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Extrai uma mensagem legível de um erro do axios. Quando a requisição usa
 * responseType "blob", o corpo do erro também vem como Blob — e não pode ser
 * renderizado diretamente como texto no React.
 */
async function extrairMensagemErro(error: any, padrao: string): Promise<string> {
    const data = error?.response?.data;

    if (typeof data === "string" && data.trim())
        return data;

    if (data instanceof Blob) {
        try {
            const texto = await data.text();

            if (texto) {
                try {
                    const json = JSON.parse(texto);
                    return json?.mensagem ?? json?.message ?? json?.title ?? texto;
                } catch {
                    return texto;
                }
            }
        } catch {
            // Ignora falha ao ler o conteúdo do Blob.
        }
    }

    return padrao;
}

export function useVagas() {
    const [vagas, setVagas] = useState<VagaRecebida[]>([]);
    const [vagaBuscada, setVagaBuscada] = useState<VagaRecebida | null>(null);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>("");
    const [numeroVagas, setNumeroVagas] = useState<number>(0);
    const [enviandoVaga, setEnviandoVaga] = useState(false);
    const [mensagemEnvio, setMensagemEnvio] = useState<string | null>(null);
    const [baixandoVaga, setBaixandoVaga] = useState(false);

    const router = useRouter();

    const {
        usuario
    } = useAuth();


    async function carregarVagasEmpresaId() {
        try {
            setCarregando(true);
            setErro(null);

            const data = await vagaService.listarVagasPorEmpresa(usuario?.empresaId ?? 0);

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



    async function listarVagas() {
        try {
            setCarregando(true);
            setErro(null);

            const data = await vagaService.listarVagas();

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

    async function cadastrarVagas(vagaAdiciona: VagaCadastrada) {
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
            setErro(await extrairMensagemErro(error, "Erro ao enviar a vaga para os gestores."));
        } finally {
            setEnviandoVaga(false);
        }
    };

    async function baixarVagaPdf(vagaId: number) {
        try {
            setBaixandoVaga(true);
            setErro(null);

            const pdf = await vagaService.baixarVagaPdf(vagaId);
            const url = window.URL.createObjectURL(pdf);
            const link = document.createElement("a");

            link.href = url;
            link.download = `vaga-${vagaId}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error: any) {
            setErro(await extrairMensagemErro(error, "Erro ao baixar o PDF da vaga."));
        } finally {
            setBaixandoVaga(false);
        }
    };

    useEffect(() => {
        if (usuario?.empresaId) {
            carregarVagasEmpresaId();
            filtrarVagas();
        }
    }, [usuario?.empresaId]);
    
    useEffect(() => {
        if(!usuario?.empresaId) {
            listarVagas();
            filtrarVagas();
        }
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
        baixandoVaga,

        //? Funcoes
        obterVagaPorId,
        filtrarVagas,
        cadastrarVagas,
        enviarVagaParaGestores,
        baixarVagaPdf,
    };
}