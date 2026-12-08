// src/app/layout.tsx
import type { ReactNode } from 'react';
import { Instrument_Sans, Jost, Geist } from "next/font/google";
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'sonner';
import { Metadata } from 'next';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NextHire",
  description: "Plataforma de vagas e candidaturas",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${instrumentSans.variable} ${jost.variable}`}
    >
      <body className="font-sans antialiased bg-[#EDF0F7]">
        <AuthProvider>
          {children}
          <Toaster richColors position="top-right" duration={3000} />
        </AuthProvider>
      </body>
    </html>
  );
}