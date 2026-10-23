import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "4deploy — Estudio de desarrollo web en Buenos Aires",
  description: "Estudio de desarrollo web creativo en Buenos Aires. Diseño, tecnología y experiencias digitales hechas para salir al mundo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${jakarta.variable} ${mono.variable}`}>
      <body><a className="skip-link" href="#main">Saltar al contenido</a>{children}</body>
    </html>
  );
}
