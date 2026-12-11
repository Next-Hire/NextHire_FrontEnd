import axios from "axios";
import { api } from "./api";

export interface EstadoLocalidade {
    id: number;
    sigla: string;
    nome: string;
}

export interface CidadeLocalidade {
    id: number;
    nome: string;
    uf: string;
    estado: string;
}

const IBGE_MUNICIPIOS_URL =
    "https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome";

let cidadesEmCache: Promise<CidadeLocalidade[]> | null = null;

async function buscarCidadesDiretoIbge(): Promise<CidadeLocalidade[]> {
    const { data } = await axios.get<any[]>(IBGE_MUNICIPIOS_URL, {
        timeout: 30_000,
    });

    if (!Array.isArray(data))
        return [];

    return data.map((municipio) => {
        const ufObj =
            municipio?.microrregiao?.mesorregiao?.UF ??
            municipio?.["regiao-imediata"]?.["regiao-intermediaria"]?.UF;

        return {
            id: Number(municipio.id),
            nome: String(municipio.nome ?? ""),
            uf: String(ufObj?.sigla ?? ""),
            estado: String(ufObj?.nome ?? ""),
        };
    });
}

export const localidadeService = {
    async listarEstados(): Promise<EstadoLocalidade[]> {
        const { data } = await api.get<EstadoLocalidade[]>("Localidade/estados", {
            timeout: 30_000,
        });

        return Array.isArray(data) ? data : [];
    },

    listarCidades(): Promise<CidadeLocalidade[]> {
        if (!cidadesEmCache) {
            cidadesEmCache = api
                .get<CidadeLocalidade[]>("Localidade/cidades", { timeout: 15_000 })
                .then(({ data }) => (Array.isArray(data) && data.length > 0 ? data : buscarCidadesDiretoIbge()))
                .catch(() => buscarCidadesDiretoIbge())
                .catch((error) => {
                    cidadesEmCache = null;
                    throw error;
                });
        }

        return cidadesEmCache;
    },
};