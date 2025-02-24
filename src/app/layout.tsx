// src/app/layout.tsx
import React from "react";
import Header from "./Components/Header/Header"; // Exemplo de componente
import Footer from "./Components/Footer/Footer"; // Exemplo de componente
import "./globals.css"; // Importando estilos globais

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />

        {children}
        
        <Footer />
      </body>
    </html>
  );
}
