'use client'

import { ReactNode, useEffect, useState } from "react"
import { useParams, usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { toast } from "sonner"
// importe seus services (ajuste os nomes dos métodos conforme estão no seu projeto)
import { processoSeletivoService } from "@/service/processoSeletivoService"
// import { vagaService } from "@/service/vagaService"

interface RotaPrivadaProps {
  children: ReactNode
  cargosPermitidos?: string[]
  redirecionarPara?: string
}

export default function RotaPrivada({
  children,
  cargosPermitidos,
  redirecionarPara = "/login",
}: RotaPrivadaProps) {
  const { usuario, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname() // para fazer a privatizacao no caminho da url
  const params = useParams()

  const [caminhoURL, setcaminhoURL] = useState<string | null>(null)

  const cargoUsuario = usuario?.tipoUsuario?.toLowerCase() ?? ""
  const temPermissaoCargo =
    !cargosPermitidos ||
    cargosPermitidos.length === 0 ||
    cargosPermitidos.map((varAux) => varAux.toLowerCase()).includes(cargoUsuario)

  // Rotas que exigem checar se o ID da URL pertence à empresaId do JWT
  const processoSeletivoId = params?.processoSeletivoId
    ? Number(params.processoSeletivoId)
    : null
  const vagaId =
    pathname.startsWith("/detalhe-vaga/") && params?.id
      ? Number(params.id)
      : null

  const precisaValidarEmpresa = Boolean(processoSeletivoId || vagaId)

  // 1. Validação de login e cargo
  useEffect(() => {
    if (loading) return

    if (!usuario) {
      router.replace("/login")
      return
    }

    if (!temPermissaoCargo) {
      toast.error("Você não tem permissão para acessar esta página.")
      router.replace(redirecionarPara)
    }
  }, [loading, usuario, temPermissaoCargo, router, redirecionarPara])

  // 2. Validação de empresaId para rotas com ID na URL
  useEffect(() => {
    if (loading || !usuario || !temPermissaoCargo || !precisaValidarEmpresa) {
      return
    }

    let ativo = true

    async function validarRecursoDaEmpresa() {
      try {
        if (!usuario?.empresaId) {
          throw new Error("Usuário sem empresaId no token")
        }

        let pertenceAEmpresa = false

        if (processoSeletivoId) {
           // na pratica, vai fazer dois gets simultaneos para conferir.
          const processos = await processoSeletivoService.listagemProcessoSeletivoPorEmpresa(usuario.empresaId)
          pertenceAEmpresa = processos.some(
            (p: any) => Number(p.processoSeletivoId ?? p.id) === processoSeletivoId
          )
 
        }

        /*
        if (vagaId) { implementar com vaga
          const vaga = await vagaService.getById(vagaId)
          pertenceAEmpresa = Number(vaga.empresaId) === Number(usuario.empresaId)
        }
        */

        if (!ativo) 
            return

        if (!pertenceAEmpresa) 
                {
                    //ja que não tem tratativa de backEnd ( e zero vontade de mexer de novo nisso )
                    toast.error("Acesso negado: este recurso pertence a outra empresa.")
                    router.replace("/processo-seletivo")
                    return
            }

        setcaminhoURL(pathname)
      } catch (error) 
      {
        if (!ativo) return
        toast.error("Você não tem permissão para acessar este recurso.")
        router.replace("/home")
      }
    }

    validarRecursoDaEmpresa()

    return () => {
      ativo = false
    }
  }, [
    loading,
    usuario,
    temPermissaoCargo,
    precisaValidarEmpresa,
    processoSeletivoId,
    vagaId,
    pathname,
    router,
  ])

  const aguardandoValidacaoEmpresa =
    precisaValidarEmpresa && caminhoURL !== pathname

  if (loading || !usuario || !temPermissaoCargo || aguardandoValidacaoEmpresa) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span>Verificando permissões...</span>
      </div>
    )
  }

      return (
      <>
        {children}
        </>
    )
}