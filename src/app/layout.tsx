import type { Metadata } from "next";
import { Instrument_Sans, Jost, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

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
  description: "Plataforma de vagas e candidaturas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", instrumentSans.variable, jost.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col bg-[#EDF0F7]">{children}</body>
    </html>
  );
}
