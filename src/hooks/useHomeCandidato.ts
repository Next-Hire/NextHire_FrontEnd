
"use client";

import { useEffect, useMemo, useState } from "react";

import { vagaService } from "@/service/vagaService";
import { usuarioService } from "@/service/usuarioService";

import type { VagaHomeDTO } from "@/@type/vaga";

export function useHomeCandidato() {

    const [vagasAbertas, setVagasAbertas] = useState<VagaHomeDTO[]>([]);
    const [quantidadeCandidatos, setQuantidadeCandidatos] = useState<number | null>(null);

    const [carregandoVagas, setCarregandoVagas] = useState(true);
    const [falhaVagas, setFalhaVagas] = useState(false);

    useEffect(() => {

        let componenteAtivo = true;

        async function carregarVagas() {
            try {
                const vagas = await vagaService.listarVagasAbertas();

                if (componenteAtivo) {
                    setVagasAbertas(vagas);
                }

            } catch (error) {
                console.error("Erro ao carregar vagas:", error);

                if (componenteAtivo) {
                    setFalhaVagas(true);
                }

            } finally {
                if (componenteAtivo) {
                    setCarregandoVagas(false);
                }
            }
        }

        async function carregarCandidatos() {
            try {
                const quantidade =
                    await usuarioService.buscarQuantidadeCandidatos();

                if (componenteAtivo) {
                    setQuantidadeCandidatos(quantidade);
                }

            } catch (error) {
                console.error("Erro ao carregar candidatos:", error);
            }
        }

        carregarVagas();
        carregarCandidatos();

        return () => {
            componenteAtivo = false;
        };

    }, []);

    // Calcula quantos setores diferentes possuem vagas abertas
    const quantidadeSetores = useMemo(() => {
        return new Set(
            vagasAbertas
                .map(vaga => vaga.setorId)
                .filter(id => Number.isFinite(id) && id > 0)
        ).size;
    }, [vagasAbertas]);

    // Limita a exibição a quatro vagas
    const vagasExibidas = vagasAbertas.slice(0, 4);

    return {
        vagasAbertas,
        vagasExibidas,

        quantidadeVagas: vagasAbertas.length,
        quantidadeSetores,
        quantidadeCandidatos,

        carregandoVagas,
        falhaVagas
    };
}
