import { empresaPOST, empresaRecebida } from "@/@types/empresa";
import { empresaService } from "@/service/empresaService";
import { useState } from "react";

function extrairMensagemErro(error: any, padrao: string): string {
    const data = error?.response?.data;

    if (typeof data === "string" && data.trim()) {
        return data;
    }

    if (data && typeof data === "object") {
        if (typeof data.mensagem === "string" && data.mensagem.trim()) return data.mensagem;
        if (typeof data.message === "string" && data.message.trim()) return data.message;
        if (typeof data.title === "string" && data.title.trim()) return data.title;
    }

    return padrao;
}

export function useEmpresa() {
    const [empresas, setEmpresas] = useState<empresaRecebida[]>([]);
    const [empresaCadastrada, setEmpresaCadastrada] = useState<empresaRecebida | null>(null);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);
    const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

    async function listarEmpresas() {
        try {
            setCarregando(true);
            setErro(null);

            const data = await empresaService.listarEmpresas();
            setEmpresas(Array.isArray(data) ? data : []);
            return data;
        } catch (error: any) {
            setErro(extrairMensagemErro(error, "Erro ao carregar empresas."));
            console.error("Erro ao carregar empresas", error);
            return [];
        } finally {
            setCarregando(false);
        }
    }

    async function cadastrarEmpresa(dados: empresaPOST) {
        if (!dados.nome?.trim()) {
            setErro("Informe o nome da empresa.");
            return null;
        }

        try {
            setCarregando(true);
            setErro(null);
            setMensagemSucesso(null);

            const data = await empresaService.adicionarEmpresa(dados);

            setEmpresaCadastrada(data);
            setEmpresas((anteriores) => [...anteriores, data]);
            setMensagemSucesso("Empresa cadastrada com sucesso!");

            return data;
        } catch (error: any) {
            setErro(extrairMensagemErro(error, "Erro ao cadastrar empresa."));
            console.error("Erro ao cadastrar empresa", error);
            return null;
        } finally {
            setCarregando(false);
        }
    }

    function limparMensagens() {
        setErro(null);
        setMensagemSucesso(null);
    }

    return {
        // Variáveis
        empresas,
        empresaCadastrada,
        carregando,
        erro,
        mensagemSucesso,

        // Funções
        listarEmpresas,
        cadastrarEmpresa,
        limparMensagens,
    };
}