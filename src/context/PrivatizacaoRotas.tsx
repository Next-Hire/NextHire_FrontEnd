'use client'

import { ReactNode, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext" // ajuste o caminho do seu AuthContext
import { toast } from "sonner"

interface RotaPrivadaProps {
  children: ReactNode
  cargosPermitidos?: string[] // ex: ["gestor", "analista"]
  redirecionarPara?: string
}

export function RotaPrivada({
  children,
  cargosPermitidos,
  redirecionarPara = "/home",
}: RotaPrivadaProps) {
  const { usuario, loading } = useAuth()
  const router = useRouter()

  const cargoUsuario = usuario?.tipoUsuario?.toLowerCase() ?? "" // tem que vir de algum jeito
  const temPermissaoCargo =
    !cargosPermitidos ||
    cargosPermitidos.length === 0 ||
    cargosPermitidos.map((c) => c.toLowerCase()).includes(cargoUsuario)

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

  // Enquanto carrega ou se não estiver autorizado, não renderiza o conteúdo (evita "piscar" a tela)
  if (loading || !usuario || !temPermissaoCargo) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span>Carregando...</span>
      </div>
    )
  }

  return <>{children}</>
}