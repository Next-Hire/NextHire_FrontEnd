'use client';

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

import { FormacaoAcademicaDTO, IdiomaDTO, ContatoDTO, SituacaoProfissional, AtualizarInformacaoCandidatoDTO, AdicionarInformacaoCandidatoDTO,InformacaoCandidatoResponseDTO  } from "@/@types/infoCandidatoTypes";


import {
  informacaoCandidatoService,
} from "@/service/infoCandidatoService";
import { api } from "@/service/api";

export function usePerfilCandidato() {
  const { usuario, loading: authLoading } = useAuth();

  const [informacaoCandidato, setInformacaoCandidato] =
    useState<InformacaoCandidatoResponseDTO | null>(null);
  const [possuiCurriculo, setPossuiCurriculo] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregarPerfil = useCallback(async () => {
    if (!usuario?.usuarioId) return;

    try {
      setCarregando(true);
      setErro(null);

      const dados = await informacaoCandidatoService.buscarPorCandidato(
        usuario.usuarioId
      );
      setInformacaoCandidato(dados);

      try {
        const { data } = await api.get<
          Array<{ usuario?: { candidatoId?: number } }>
        >("/Curriculo/Listagem");
        setPossuiCurriculo(
          data.some((curriculo) => curriculo.usuario?.candidatoId === usuario.usuarioId)
        );
      } catch {
        setPossuiCurriculo(false);
      }
    } catch (error: any) {
      if (error?.response?.status === 404) {
        setInformacaoCandidato(null);
      } else {
        setErro("Não foi possível carregar os dados do perfil.");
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

  return {
    usuario,
    informacaoCandidato,
    possuiCurriculo,
    carregando: authLoading || carregando,
    erro,
  };
}