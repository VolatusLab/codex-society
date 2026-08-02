import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";

import "./globals.css";

/*
 * As três fontes espelham a tipografia do emblema (docs/heraldica.md):
 * serifada para o conhecimento registrado, sans para o método, monoespaçada
 * para as miudezas técnicas. Auto-hospedadas pelo next/font — nenhuma
 * requisição a terceiro em tempo de execução.
 */
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--fonte-display",
  display: "swap",
});

const corpo = Inter({
  subsets: ["latin"],
  variable: "--fonte-corpo",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--fonte-mono",
  display: "swap",
});

/*
 * Base para resolver URLs absolutas de Open Graph. Enquanto não houver domínio
 * próprio (ver docs/roadmap.md, Fase 1), a Vercel fornece a URL do deploy.
 */
const urlBase = process.env["NEXT_PUBLIC_URL_BASE"]
  ? new URL(process.env["NEXT_PUBLIC_URL_BASE"])
  : process.env["VERCEL_PROJECT_PRODUCTION_URL"]
    ? new URL(`https://${process.env["VERCEL_PROJECT_PRODUCTION_URL"]}`)
    : new URL("http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: urlBase,
  title: "Codex Society — Ex Codice, Aedificamus",
  description:
    "Comunidade de engenharia dedicada a preservar conhecimento e transformá-lo em software, automação, inteligência artificial e infraestrutura.",
  applicationName: "Codex Society",
  authors: [{ name: "Codex Society" }],
  openGraph: {
    title: "Codex Society",
    description:
      "Conhecimento preservado. Engenharia aplicada. Legado construído.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/codex-society.png", width: 1254, height: 1254 }],
  },
  icons: {
    icon: "/codex-society.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${corpo.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
