import Link from "next/link";
import React from "react";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <div className="fixed top-0 left-0 w-full h-16 z-50">
      <header className="bg-my-image bg-cover bg-center h-20 flex justify-center items-center  px-4 md:px-8 w-full">
        {/* Logo/Home */}
        <Link
          href="/"
          className=" text-blue-600 font-semibold cursor-pointer flex justify-items-center"
        >

          <h1 className="text-xl font-bold text-center md:text-2xl lg:text-3xl">
          Acompanhamento
        </h1>
        </Link>
      </header>
      <Navbar />
    </div>
  );
}
