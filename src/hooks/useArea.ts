import { AreaCadastrada, AreaRecebida } from "@/@types/areaOcupacao";
import ListaVaga from "@/components/listaVaga/listaVaga";
import { areaOcupacaoService } from "@/service/areaService";
import { useEffect, useState } from "react";
import { decodificarToken, useAuth } from "@/context/AuthContext";

export function useArea() {
    const [areas, setAreas] = useState<AreaRecebida[]>([]);
    const [area, setArea] = useState<AreaRecebida | null>(null)
    const [carregandoArea, setCarregandoArea] = useState(false);
    const [erroArea, setErroArea] = useState<string | null>("");

    const {
        usuario
    } = useAuth();
    
    async function carregarArea() {
        try {
            setCarregandoArea(true);
            setErroArea(null);

            const data = await areaOcupacaoService.ListarAreaOcupacao();

            if (!Array.isArray(data))
                setAreas([]);

            setAreas(data);
        } catch (error: any) {
            setErroArea(error.response?.data);
            console.error("Erro ao carregar areas", error);
        } finally {
            setCarregandoArea(false);
        }
    }

    async function buscarAreasPorNome(nomeArea: string) {
        try {
            setCarregandoArea(true);
            setErroArea(null);

            const data = await areaOcupacaoService.buscarAreaOcupacaoPorNome(nomeArea);

            if (!Array.isArray(data))
                setAreas([]);

            setAreas(data);
        } catch (error: any) {
            setErroArea(error.response?.data);
            console.error("Erro ao carregar areas", error);
        } finally {
            setCarregandoArea(false);
        }
    }

    async function buscarAreaPorId(areaId: number) {
        try {
            setCarregandoArea(true);
            setErroArea(null);

            const data = await areaOcupacaoService.buscarAreaOcupacaoPorId(areaId);

            if (!Array.isArray(data))
                setAreas([]);

            setArea(data);
        } catch (error: any) {
            setErroArea(error.response?.data);
            console.error("Erro ao carregar areas", error);
        } finally {
            setCarregandoArea(false);
        }
    }

    async function buscarAreaPorEmpresaId(empresaId: number) {
        try {
            setCarregandoArea(true);
            setErroArea(null);

            const data = await areaOcupacaoService.buscarAreaOcupacaoPorEmpresaId(empresaId);

            if (!Array.isArray(data))
                setAreas([]);

            setAreas(data);
        } catch (error: any) {
            setErroArea(error.response?.data);
            console.error("Erro ao carregar areas", error);
        } finally {
            setCarregandoArea(false);
        }
    }

    async function cadastrarArea(areaAdicionada: AreaCadastrada) {
        try {
            setCarregandoArea(true);
            setErroArea(null);
            const data = await areaOcupacaoService.adicionarAreaOcupacao(areaAdicionada);
            return data;
        } catch (error: any) {
            setErroArea(error.response?.data)
        } finally {
            setCarregandoArea(false)
        }
    }

    async function atualizarArea(areaId: number, areaAdicionada: AreaCadastrada) {
        try {
            setCarregandoArea(true);
            setErroArea(null);
            const data = await areaOcupacaoService.atualizarAreaOcupacao(areaId, areaAdicionada);
            return data;
        } catch (error: any) {
            setErroArea(error.response?.data)
        } finally {
            setCarregandoArea(false)
        }
    }

    async function removerArea(areaId: number) {
        try {
            setCarregandoArea(true);
            setErroArea(null);

            const data = await areaOcupacaoService.removerAreaOcupacao(areaId);
            return data
        } catch (error: any) {
            setErroArea(error.response?.data)
        } finally {
            setCarregandoArea(false)
        }
    }

    useEffect(() => {
        if(usuario?.empresaId) {
            console.log(usuario?.empresaId);
            buscarAreaPorEmpresaId(Number(usuario?.empresaId));
        }
    }, [usuario?.empresaId]);

    return {
        areas,
        carregandoArea,
        erroArea,

        buscarAreaPorEmpresaId,
        carregarArea,
        buscarAreaPorId,
        buscarAreasPorNome,
        cadastrarArea,
        atualizarArea,
        removerArea
    }


}