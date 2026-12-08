import { useState } from "react";
import { toast } from "sonner";
import { anotacaoService } from "@/service/anotacaoService";
import {anotacaoPOST, ListarAnotacaoResponse} from "@/@types/anotacao"

export function useAnotacao() {
  const [carregandoAnotacao, setCarregandoAnotacao] = useState(false);
  const [erroAnotacao, setErroAnotacao] = useState<string | null>(null);

  async function adicionarAnotacao(
    payload: anotacaoPOST
  ): Promise<ListarAnotacaoResponse | undefined> {
    try {
      setCarregandoAnotacao(true);
      setErroAnotacao(null);

      const dados = await anotacaoService.adicionarAnotacao(payload);
      toast.success("Anotação adicionada com sucesso!");
      return dados;
    } catch (error: any) {
      let mensagemErro =
        (typeof error?.response?.data === "string" && error.response.data) ||
        error?.response?.data?.mensagem ||
        error?.response?.data?.message ||
        error?.message ||
        "Não foi possível cadastrar a anotação";
        if(error?.response.status === 403)
          mensagemErro = `Você não possuí permissão para adicionar anotações neste ranking`

      setErroAnotacao(mensagemErro);
      toast.error(mensagemErro);
      return undefined;
    } finally {
      setCarregandoAnotacao(false);
    }
  }

  return {
    adicionarAnotacao,
    carregandoAnotacao,
    erroAnotacao,
  };
}