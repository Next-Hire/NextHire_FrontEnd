import type { Metadata } from "next";
import { Instrument_Sans, Jost, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
  description: "Plataforma de recrutamento, vagas e entrevistas",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html
      lang="pt-BR"
      className={cn("h-full", "antialiased", instrumentSans.variable, jost.variable, "font-sans", geist.variable)}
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
