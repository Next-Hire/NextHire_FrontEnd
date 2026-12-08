// src/context/PrivatizacaoRotas.tsx
'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { processoSeletivoService } from '@/service/processoSeletivoService';
import { vagaService } from '@/service/vagaService';

export type TipoCargo = 'gestor' | 'analista' | 'candidato' | 'adm';

interface RotaPrivadaProps {
  children: ReactNode;
  cargosPermitidos: TipoCargo[];
  validarEmpresa?: boolean;
}

/**
 * O backend devolve o perfil do analista como "analista_rh" (enum AnalistaRh),
 * enquanto as rotas do front usam "analista". Também aceita variações de
 * caixa/separador ("AnalistaRh", "analista-rh").
 */
function normalizarCargo(valor?: string | null): TipoCargo | '' {
  const cargo = (valor ?? '').trim().toLowerCase().replace(/[\s_-]/g, '');

  if (cargo === 'analistarh' || cargo === 'analista') return 'analista';
  if (cargo === 'gestor') return 'gestor';
  if (cargo === 'candidato') return 'candidato';
  if (cargo === 'adm' || cargo === 'admin' || cargo === 'administrador') {
    return 'adm';
  }

  return (valor ?? '').trim().toLowerCase() as TipoCargo;
}

function obterRotaInicialPorCargo(cargo: string): string {
  const cargoNormalizado = normalizarCargo(cargo);

  if (
    cargoNormalizado === 'gestor' ||
    cargoNormalizado === 'analista' ||
    cargoNormalizado === 'adm'
  ) {
    return '/homeFuncionario';
  }
  if (cargoNormalizado === 'candidato') {
    return '/candidato';
  }
  return '/login';
}

export function RotaPrivada({
  children,
  cargosPermitidos,
  validarEmpresa = false,
}: RotaPrivadaProps) {
  const { usuario, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const [urlValidada, setUrlValidada] = useState<string | null>(null);

  const cargoUsuario = normalizarCargo(usuario?.tipoUsuario);
  const temPermissaoCargo = cargosPermitidos
    .map((c) => normalizarCargo(c))
    .includes(cargoUsuario);

  const processoSeletivoId = params?.processoSeletivoId
    ? Number(params.processoSeletivoId)
    : null;
  const vagaId =
    pathname.startsWith('/detalhe-vaga/') && params?.id
      ? Number(params.id)
      : null;

  const precisaValidarEmpresa =
    validarEmpresa && Boolean(processoSeletivoId || vagaId);

  // 1. Validação de autenticação e cargo (bloqueia Candidato <-> Gestor/Analista)
  useEffect(() => {
    if (loading) return;

    if (!usuario) {
      router.replace('/login');
      return;
    }

    if (!temPermissaoCargo) {
      toast.error('Você não tem permissão para acessar esta página.');
      router.replace(obterRotaInicialPorCargo(cargoUsuario));
    }
  }, [loading, usuario, temPermissaoCargo, cargoUsuario, router]);

  // 2. Validação multi-tenant (empresaId) para rotas dinâmicas
  useEffect(() => {
    if (loading || !usuario || !temPermissaoCargo || !precisaValidarEmpresa) {
      return;
    }

    let ativo = true;

    async function validarRecursoDaEmpresa() {
      try {
        if (!usuario?.empresaId) {
          throw new Error('Usuário sem empresaId no token');
        }

        let pertenceAEmpresa = false;

        if (processoSeletivoId) {
          const processos =
            await processoSeletivoService.listagemProcessoSeletivoPorEmpresa(
              usuario.empresaId
            );
          pertenceAEmpresa = processos.some(
            (p: any) =>
              Number(p.processoSeletivoId ?? p.id) === processoSeletivoId
          );
        }

        if (vagaId) {
          // Ajuste para o nome exato do método GET por ID no seu vagaService.ts
          const vaga = await vagaService.buscarPorId(vagaId);
          pertenceAEmpresa =
            Number(vaga?.empresaId) === Number(usuario.empresaId);
        }

        if (!ativo) return;

        if (!pertenceAEmpresa) {
          toast.error('Acesso negado: este recurso pertence a outra empresa.');
          router.replace('/homeFuncionario');
          return;
        }

        setUrlValidada(pathname);
      } catch {
        if (!ativo) return;
        toast.error('Você não tem permissão para acessar este recurso.');
        router.replace('/homeFuncionario');
      }
    }

    validarRecursoDaEmpresa();

    return () => {
      ativo = false;
    };
  }, [
    loading,
    usuario,
    temPermissaoCargo,
    precisaValidarEmpresa,
    processoSeletivoId,
    vagaId,
    pathname,
    router,
  ]);

  const aguardandoEmpresa =
    precisaValidarEmpresa && urlValidada !== pathname;

  if (loading || !usuario || !temPermissaoCargo || aguardandoEmpresa) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span>Verificando permissões...</span>
      </div>
    );
  }

  return <>{children}</>;
}