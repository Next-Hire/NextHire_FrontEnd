'use client';

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { FormacaoAcademicaDTO, IdiomaDTO, ContatoDTO, SituacaoProfissional, AtualizarInformacaoCandidatoDTO, AdicionarInformacaoCandidatoDTO,InformacaoCandidatoResponseDTO  } from "@/@types/infoCandidatoTypes";
import {
  
  informacaoCandidatoService,
} from "@/service/infoCandidatoService";
import {
  LerCurriculoCandidatoDTO,
  curriculoService,
} from "@/service/awsCurriculoService";

export function usePerfilAWS() {
  const { usuario, loading: authLoading } = useAuth();

  const [informacaoCandidato, setInformacaoCandidato] =
    useState<InformacaoCandidatoResponseDTO | null>(null);
  const [curriculo, setCurriculo] = useState<LerCurriculoCandidatoDTO | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [baixandoCurriculo, setBaixandoCurriculo] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregarPerfil = useCallback(async () => {
    if (!usuario?.usuarioId) return;

    try {
      setCarregando(true);
      setErro(null);

      const [resInfo, resCurriculo] = await Promise.allSettled([
        informacaoCandidatoService.buscarPorCandidato(usuario.usuarioId),
        curriculoService.buscarPorCandidatoId(usuario.usuarioId),
      ]);

      if (resInfo.status === "fulfilled") {
        setInformacaoCandidato(resInfo.value);
      } else if (resInfo.reason?.response?.status === 404) {
        setInformacaoCandidato(null);
      } else {
        setErro("Não foi possível carregar os dados do perfil.");
      }

      if (resCurriculo.status === "fulfilled") {
        // 204/"" (sem currículo) e null são tratados como "sem currículo"
        setCurriculo(resCurriculo.value || null);
      } else {
        setCurriculo(null);
      }
    } finally {
      setCarregando(false);
    }
  }, [usuario?.usuarioId]);

  useEffect(() => {
    if (!authLoading && usuario?.usuarioId) {
      carregarPerfil();
    } else if (!authLoading && !usuario) {
      setCarregando(false);
    }
  }, [authLoading, usuario, carregarPerfil]);

  const possuiCurriculo = Boolean(curriculo);

  const arquivoKey = curriculo?.curriculoConvertido?.arquivoKey;
  const nomeArquivoCurriculo = arquivoKey
    ? arquivoKey.split("/").pop() || "Curriculo.pdf"
    : possuiCurriculo
    ? "Curriculo.pdf"
    : null;

  const baixarCurriculo = async () => {
    if (!usuario?.usuarioId || !possuiCurriculo || baixandoCurriculo) return;

    try {
      setBaixandoCurriculo(true);
      const urlDownload = await curriculoService.obterLinkDownloadPorCandidato(
        usuario.usuarioId
      );

      const link = document.createElement("a");
      link.href = urlDownload;
      link.setAttribute("download", nomeArquivoCurriculo || "Curriculo.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error: any) {
      const mensagem =
        typeof error?.response?.data === "string"
          ? error.response.data
          : "Não foi possível baixar o currículo.";
      toast.error(mensagem);
    } finally {
      setBaixandoCurriculo(false);
    }
  };

  return {
    usuario,
    informacaoCandidato,
    curriculo,
    possuiCurriculo,
    nomeArquivoCurriculo,
    carregando: authLoading || carregando,
    baixandoCurriculo,
    baixarCurriculo,
    erro,
  };
}