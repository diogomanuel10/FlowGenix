import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlowGenix — Automação com IA para empresas portuguesas",
  description:
    "A FlowGenix cria automações com inteligência artificial à medida do seu negócio. Entre na lista de espera e garanta acesso prioritário.",
  keywords: [
    "automação IA",
    "inteligência artificial",
    "empresas portuguesas",
    "AI automation",
    "automação de processos",
    "FlowGenix",
  ],
  openGraph: {
    title: "FlowGenix — Automação com IA para empresas portuguesas",
    description:
      "Automatize o trabalho repetitivo e liberte a sua equipa. Entre na lista de espera da FlowGenix.",
    type: "website",
    locale: "pt_PT",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
