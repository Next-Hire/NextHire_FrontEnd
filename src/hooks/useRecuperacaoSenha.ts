"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { usuarioService } from "@/service/usuarioService";

const STORAGE_EMAIL_KEY = "nexthire_recuperacao_email";

export function useRecuperacaoSenha() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const solicitarCodigo = useCallback(
    async (email: string): Promise<boolean> => {
      const emailLimpo = email.trim();

      if (!emailLimpo) {
        toast.warning("Informe o e-mail cadastrado.");
        return false;
      }

      try {
        setLoading(true);
        setErro(null);

        await usuarioService.enviarCodigo(emailLimpo);

        if (typeof window !== "undefined") {
          sessionStorage.setItem(STORAGE_EMAIL_KEY, emailLimpo);
        }

        toast.success("Código de verificação enviado para o seu e-mail!");
        router.push(`/alterar-senha?email=${encodeURIComponent(emailLimpo)}`);
        return true;
      } catch (error: any) {
        const mensagem =
          error?.message || "Não foi possível enviar o código para este e-mail.";
        setErro(mensagem);
        toast.error(mensagem);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const redefinirSenha = useCallback(
    async (params: {
      email: string;
      codigoVerificacao: string;
      novaSenha: string;
      confirmarSenha: string;
    }): Promise<boolean> => {
      const emailLimpo = params.email.trim();
      const codigoLimpo = params.codigoVerificacao.trim();

      if (!emailLimpo) {
        toast.warning("E-mail não identificado. Solicite o código novamente.");
        return false;
      }

      if (!codigoLimpo) {
        toast.warning("Informe o código recebido por e-mail.");
        return false;
      }

      if (params.novaSenha.length < 6) {
        toast.warning("A nova senha deve ter pelo menos 6 caracteres.");
        return false;
      }

      if (params.novaSenha !== params.confirmarSenha) {
        toast.warning("As senhas informadas não coincidem.");
        return false;
      }

      try {
        setLoading(true);
        setErro(null);

        await usuarioService.atualizarSenha({
          email: emailLimpo,
          senha: params.novaSenha,
          codigoVerficacao: codigoLimpo,
        });

        if (typeof window !== "undefined") {
          sessionStorage.removeItem(STORAGE_EMAIL_KEY);
        }

        toast.success("Senha alterada com sucesso! Faça login com sua nova senha.");
        router.push("/login");
        return true;
      } catch (error: any) {
        const mensagem =
          error?.message || "Erro ao redefinir a senha. Tente novamente.";
        setErro(mensagem);
        toast.error(mensagem);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  return {
    loading,
    erro,
    solicitarCodigo,
    redefinirSenha,
    storageEmailKey: STORAGE_EMAIL_KEY,
  };
}