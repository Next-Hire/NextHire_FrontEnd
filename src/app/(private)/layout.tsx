// src/app/(private)/layout.tsx
import type { ReactNode } from 'react';
import { RotaPrivada } from '@/context/PrivatizacaoRotas';

export default function PrivateEmpresaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RotaPrivada cargosPermitidos={['gestor', 'analistarh', 'adm']} validarEmpresa={true}>
      {children}
    </RotaPrivada>
  );
}