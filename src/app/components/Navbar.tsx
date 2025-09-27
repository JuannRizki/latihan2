"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 text-2xl font-bold">
            <Link href="/">MyBrand</Link>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-400 transition">
              About
            </Link>
            <Link href="/blog/" className="hover:text-blue-400 transition">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-blue-400 transition">
              Contact
            </Link>
          </div>

          {/* Hamburger Menu (Mobile) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-gray-700 text-xl"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-2">
          <Link
            href="/"
            className="block py-2 px-3 rounded hover:bg-gray-700 transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block py-2 px-3 rounded hover:bg-gray-700 transition"
          >
            About
          </Link>
          <Link
            href="/blog/1"
            className="block py-2 px-3 rounded hover:bg-gray-700 transition"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="block py-2 px-3 rounded hover:bg-gray-700 transition"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}