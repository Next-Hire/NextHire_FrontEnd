// hooks/useSetorOcupacao.ts
import { useState, useCallback } from "react";
import { setorOcupacaoService2 } from "@/service/setorOcupacaoService";
import { setorOcupacaoGET } from "@/@types/setorOcupacaoTypes";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

export function useSetorOcupacao() {
    const [setores, setSetores] = useState<setorOcupacaoGET[]>([]);
    const [erro, setErro] = useState<string | null>(null);

    const carregarSetores = useCallback(async (empresaId: number // | null //por causa do candidato

    ) => {
        try {
            setErro(null);
            const dados = await setorOcupacaoService2.buscarSetorPorEmpresaId(empresaId) 
            console.log(`setores: ${dados}`)
               // : await setorOcupacaoService.buscarSetoresDeTodasEmpresas(); //testar quando for fazer consumo do candidato 
                                    // para que ele possa puxar todos os setores existe se puder ne

            setSetores(dados);
        } catch (error: any) {
            if (error?.response?.status === 404) {
                setSetores([]);
                return;
            }

            const mensagem =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message ||
                "Não foi possível carregar os setores."; // tem que funcionar de algum jeito
            setErro(mensagem);
            toast.error(mensagem);
        }
    }, []);

    return {
        setores,
        erro,
        carregarSetores,
    };
}