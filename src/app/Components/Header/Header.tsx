import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <header className="bg-my-image bg-cover bg-center h-screen flex items-center justify-center">
      <div className="flex mx-auto px-4 py-16">
      <Link
            href="/"
            className="bg-white text-blue-600 mx-6 px-8 py-3 rounded-full font-semibold shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          >
            Home
          </Link>
        <h1 className="text-3xl font-bold mb-4">Acompanhamento</h1>
        <div className="flex mx-auto px-4">
          <Link
            href="about"
            className="bg-white text-blue-600 mx-6 px-8 py-3 rounded-full font-semibold shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          >
            Sobre
          </Link>

          <Link
            href="/contact"
            className="bg-white text-blue-600 mx-6 px-8 py-3 rounded-full font-semibold shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg"
          >
            Contato
          </Link>
        </div>
      </div>
    </header>
  );
}
