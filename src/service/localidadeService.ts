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

// As cidades do IBGE praticamente não mudam: carrega uma vez por sessão.
let cidadesEmCache: Promise<CidadeLocalidade[]> | null = null;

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
                .get<CidadeLocalidade[]>("Localidade/cidades", { timeout: 60_000 })
                .then(({ data }) => (Array.isArray(data) ? data : []))
                .catch((error) => {
                    // Permite tentar de novo em caso de falha de rede.
                    cidadesEmCache = null;
                    throw error;
                });
        }

        return cidadesEmCache;
    },
};
