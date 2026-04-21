"use client";
import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md py-4 flex justify-center space-x-6">
      
      <Link
        to="services"
        smooth={true}
        offset={-130}
        duration={500}
        className="text-blue-600 font-semibold hover:text-blue-800 cursor-pointer"
      >
        Serviços
      </Link>
      <Link
        to="about"
        smooth={true}
        offset={-130}
        duration={500}
        className="text-blue-600 font-semibold hover:text-blue-800 cursor-pointer"
      >
        Sobre
      </Link>
      <Link
        to="contact"
        smooth={true}
        duration={500}
        className="text-blue-600 font-semibold hover:text-blue-800 cursor-pointer"
      >
        Contato
      </Link>
    </nav>
  );
}
