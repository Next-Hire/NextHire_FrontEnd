import type { Metadata } from "next";
import { Instrument_Sans, Jost } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600", "700"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NextHire",
  description: "Plataforma de recrutamento, vagas e entrevistas",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html
      lang="pt-BR"
      className={`${instrumentSans.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#EDF0F7]">
        <AuthProvider>
          <Toaster richColors position="top-right" duration={3000} />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}