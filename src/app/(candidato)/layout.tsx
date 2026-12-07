// src/app/(candidato)/layout.tsx
import { ReactNode } from 'react';
import { RotaPrivada } from '@/context/PrivatizacaoRotas';

export default function PrivateCandidatoLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RotaPrivada cargosPermitidos={['candidato']}>
      {children}
    </RotaPrivada>
  );
}