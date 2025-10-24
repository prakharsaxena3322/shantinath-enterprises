"use client";

import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header
      className={`sticky top-0 z-10 transition-all duration-300 bg-teal-500 py-4 border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-white lg:text-2xl">
          Shanti Groups
        </Link>
        <nav className="flex gap-6 lg:gap-12">
          <Link
            href="/"
            className="text-lg hover:text-cyan-400 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/login"
            className="text-lg hover:text-cyan-400 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/contact"
            className="text-lg hover:text-cyan-400 transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
