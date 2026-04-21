// src/app/layout.tsx
import React from "react";
import Footer from "./components/Footer"; // Exemplo de componente
import "./globals.css"; // Importando estilos globais
import Header from "./components/Header";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />

        <main className="pt-36">{children}</main>
        <FloatingWhatsApp />
        <Footer />
      </body>
    </html>
  );
}
