import { useState, useCallback } from "react";
import { setorOcupacaoService, setorOcupacaoService2 } from "@/service/setorOcupacaoService";
import { setorOcupacaoGET } from "@/@types/setorOcupacaoTypes";
import { SetorCadastrado } from "@/@types/setorOcupacao"; // ajuste para o arquivo onde está SetorCadastrado
import { toast } from "sonner";

function extrairMensagemErro(error: any, padrao: string): string {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  return data?.mensagem || data?.message || data?.title || padrao;
}

export function useSetorOcupacao() {
  const [setores, setSetores] = useState<setorOcupacaoGET[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

  const carregarSetores = useCallback(async (empresaId: number) => {
    try {
      setErro(null);
      const dados = await setorOcupacaoService2.buscarSetorPorEmpresaId(empresaId);
      setSetores(dados);
    } catch (error: any) {
      if (error?.response?.status === 404) {
        setSetores([]);
        return;
      }

      const mensagem = extrairMensagemErro(error, "Não foi possível carregar os setores.");
      setErro(mensagem);
      toast.error(mensagem);
    }
  }, []);

  const cadastrarSetor = useCallback(async (dados: SetorCadastrado) => {
    if (!dados.nomeSetor?.trim()) {
      const msg = "Informe o nome do setor.";
      setErro(msg);
      toast.error(msg);
      return null;
    }

    if (!dados.empresaId || dados.empresaId <= 0) {
      const msg = "Selecione uma empresa.";
      setErro(msg);
      toast.error(msg);
      return null;
    }

    if (!dados.areaId || dados.areaId <= 0) {
      const msg = "Selecione uma área de ocupação.";
      setErro(msg);
      toast.error(msg);
      return null;
    }

    try {
      setCarregando(true);
      setErro(null);
      setMensagemSucesso(null);

      const resposta = await setorOcupacaoService.adicionarSetor({
        ...dados,
        nomeSetor: dados.nomeSetor.trim(),
      });

      const msgSucesso = "Setor cadastrado com sucesso!";
      setMensagemSucesso(msgSucesso);
      toast.success(msgSucesso);
      return resposta;
    } catch (error: any) {
      const mensagem = extrairMensagemErro(error, "Não foi possível cadastrar o setor.");
      setErro(mensagem);
      toast.error(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  }, []);

  const limparMensagens = useCallback(() => {
    setErro(null);
    setMensagemSucesso(null);
  }, []);

  return {
    setores,
    carregando,
    erro,
    mensagemSucesso,
    carregarSetores,
    cadastrarSetor,
    limparMensagens,
  };
}