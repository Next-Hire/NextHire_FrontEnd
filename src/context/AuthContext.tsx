'use client'

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react"
import { jwtDecode } from "jwt-decode"
import { useRouter } from "next/navigation"
import { UsuarioGET } from "@/service/usuarioService"
import { authService } from "@/service/authService"
import { token_key } from "@/service/api"
import secureLocalStorage from "react-secure-storage"
import { toast } from "sonner"

export interface UsuarioPayload {
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"?: string
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"?: string
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"?: string
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string | "candidato"
  empresaId?: number
  nameidentifier?: string
  usuarioID?: string
  usuarioId?: string
  email?: string
  name?: string
  exp?: number
  iss?: string
  aud?: string
  sub?: string
  id?: string
}

export interface AuthContextData {
  usuario: UsuarioGET | null
  empresaId: number | null
  token: string | null
  email: string
  setEmail: (email: string) => void
  senha: string
  setSenha: (senha: string) => void
  loading: boolean
  erro: string | null
  handleLogin: () => Promise<void>
  loginComToken: (tokenRecode: string) => Promise<void>
  logout: () => void
  atualizarEstadoUsuario: (novosDados: Partial<UsuarioGET>) => void
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

function normalizarTipoUsuario(valor?: string): string {
  if (!valor) return ""

  const tipo = valor.toLowerCase().replace(/[\s_-]/g, "")

  switch (tipo) {
    case "analistarh":
      return "analista_rh"
    case "gestor":
      return "gestor"
    case "candidato":
      return "candidato"
    case "adm":
      return "adm"
    default:
      return valor.toLowerCase()
  }
}

function rotaInicialPorTipo(tipoUsuario?: string | null): string {
  return normalizarTipoUsuario(tipoUsuario ?? "") === "candidato"
    ? "/candidato"
    : "/homeFuncionario"
}

export function decodificarToken(token: string) {
  try {
    const decoded = jwtDecode<UsuarioPayload>(token)

    const rawId =
      decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] ||
      decoded.nameidentifier ||
      decoded.usuarioID ||
      decoded.usuarioId ||
      decoded.sub ||
      decoded.id

    const nome =
      decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] ||
      decoded.name ||
      "Usuário"

    const email =
      decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"] ||
      decoded.email ||
      ""

    const role =
      decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || ""

    const empresaId = decoded.empresaId ? Number(decoded.empresaId) : null

    return {
      usuarioId: Number(rawId) || 0,
      nome,
      email,
      tipoUsuario: normalizarTipoUsuario(role),
      empresaId,
      exp: decoded.exp,
    }
  } catch (error) {
    console.error("Erro ao decodificar token:", error)
    return null
  }
}

async function buscarDadosComplementares(emailUsuario: string) {
  try {
    return await authService.getUsuario(emailUsuario)
  } catch (error: any) {
    if (error?.response?.status !== 404) {
      console.warn("getUsuario indisponível para este perfil, usando dados do token:", error)
    }
    return null
  }
}

function montarUsuario(
  decodificado: ReturnType<typeof decodificarToken>,
  dadosAPI?: Partial<UsuarioGET> | null,
  emailFallback = ""
): UsuarioGET {
  return {
    usuarioId: dadosAPI?.usuarioId || decodificado?.usuarioId || 0,
    nome: dadosAPI?.nome || decodificado?.nome || "Usuário",
    email: dadosAPI?.email || decodificado?.email || emailFallback,
    primeiroAcesso: dadosAPI?.primeiroAcesso ?? false,
    statusUsuario: dadosAPI?.statusUsuario ?? true,
    tipoUsuario: normalizarTipoUsuario(
      dadosAPI?.tipoUsuario || decodificado?.tipoUsuario || ""
    ),
    empresaId: dadosAPI?.empresaId ?? decodificado?.empresaId ?? null,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioGET | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [email, setEmail] = useState<string>("")
  const [senha, setSenha] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(true)
  const [erro, setErro] = useState<string | null>(null)

  const router = useRouter()

  useEffect(() => {
    async function carregarDadosDoUsuario() {
      try {
        setLoading(true)
        const tokenSalvo = await authService.getToken()

        if (!tokenSalvo) return

        const usuarioDecodificado = decodificarToken(tokenSalvo)
        const tokenExpirado =
          usuarioDecodificado?.exp && usuarioDecodificado.exp * 1000 < Date.now()

        if (!usuarioDecodificado || tokenExpirado) {
          authService.logout()
          setToken(null)
          setUsuario(null)
          return
        }

        setToken(tokenSalvo)

        const dadosUsuario = usuarioDecodificado.email
          ? await buscarDadosComplementares(usuarioDecodificado.email)
          : null

        const usuarioFinal = montarUsuario(usuarioDecodificado, dadosUsuario)

        setUsuario(usuarioFinal)
        authService.salvarUsuario(usuarioFinal)
      } catch (error) {
        console.error("Erro ao carregar os dados do usuário:", error)
        authService.logout()
        setToken(null)
        setUsuario(null)
      } finally {
        setLoading(false)
      }
    }

    carregarDadosDoUsuario()
  }, [])

  async function handleLogin() {
    setErro(null)
    const emailFormatado = email.trim().toLowerCase()
    const senhaAtual = senha.trim()

    if (!emailFormatado || !senhaAtual) {
      setErro("Preencha todos os campos..")
      return
    }

    try {
      setLoading(true)

      const response = await authService.login({
        email: emailFormatado,
        senha: senhaAtual,
      })

      const tokenRecebido = response.token
      setToken(tokenRecebido)

      const usuarioDecodificado = decodificarToken(tokenRecebido)
      const dadosUsuarioAPI = await buscarDadosComplementares(emailFormatado)
      const usuarioEncontrado = montarUsuario(
        usuarioDecodificado,
        dadosUsuarioAPI,
        emailFormatado
      )

      setUsuario(usuarioEncontrado)
      authService.salvarUsuario(usuarioEncontrado)

      setEmail("")
      setSenha("")

      console.log("O id da empresa é: " + usuarioEncontrado.empresaId)
      toast.success("Bem vindo ao sistema " + usuarioEncontrado.nome)
      setTimeout(() => {
        router.replace(rotaInicialPorTipo(usuarioEncontrado.tipoUsuario))
      }, 3000)
    } catch (error: any) {
      const status = error?.response?.status
      if (status === 400 || status === 401 || status === 404) {
        const data = error.response.data
        const mensagem = typeof data === "string" ? data : data?.message
        setErro(mensagem || "E-mail ou senha inválidos.")
        toast.error(mensagem || "E-mail ou senha incorretos")
      } else {
        setErro("Não foi possível conectar ao servidor.")
      }
    } finally {
      setLoading(false)
    }
  }

  async function loginComToken(tokenRecode: string) {
    try {
      setLoading(true)
      const usuarioDecodificado = decodificarToken(tokenRecode)

      if (!usuarioDecodificado || !usuarioDecodificado.email) {
        throw new Error("Token inválido")
      }

      // Salva o token na mesma chave usada pelo interceptor do axios.
      await secureLocalStorage.setItem(token_key, tokenRecode)
      setToken(tokenRecode)

      const dadosUsuarioAPI = await buscarDadosComplementares(usuarioDecodificado.email)
      const usuarioEncontrado = montarUsuario(usuarioDecodificado, dadosUsuarioAPI)

      setUsuario(usuarioEncontrado)
      authService.salvarUsuario(usuarioEncontrado)

      toast.success("Bem vindo ao sistema " + usuarioEncontrado.nome)
      router.replace(rotaInicialPorTipo(usuarioEncontrado.tipoUsuario))
    } catch (error) {
      console.error("Erro ao autenticar com token:", error)
      toast.error("Falha ao processar login.")
      router.replace("/login")
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    authService.logout()
    setToken(null)
    setUsuario(null)
    router.replace("/login")
  }

  function atualizarEstadoUsuario(novosDados: Partial<UsuarioGET>) {
    setUsuario((prev) => {
      if (!prev) return null
      const atualizado = { ...prev, ...novosDados }
      authService.salvarUsuario(atualizado)
      return atualizado
    })
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        empresaId: usuario?.empresaId ?? null,
        token,
        email,
        setEmail,
        senha,
        setSenha,
        loading,
        erro,
        handleLogin,
        loginComToken,
        logout,
        atualizarEstadoUsuario,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {

    const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  }

  return context
}