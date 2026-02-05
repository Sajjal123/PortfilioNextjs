"use client";

import { useState } from "react";
import Link from "next/link";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        onClick={toggleMenu}
        className="p-2"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 p-4 space-y-2 z-40">
          <Link
            href="/portfolio"
            className="block px-4 py-2 hover:text-[#2EAFE4] transition-colors"
            onClick={closeMenu}
          >
            Portfolio
          </Link>
          <Link
            href="/categories/web"
            className="block px-4 py-2 hover:text-[#2EAFE4] transition-colors"
            onClick={closeMenu}
          >
            Web
          </Link>
          <Link
            href="/categories/branding"
            className="block px-4 py-2 hover:text-[#2EAFE4] transition-colors"
            onClick={closeMenu}
          >
            Branding
          </Link>
          <Link
            href="/categories/ui-ux"
            className="block px-4 py-2 hover:text-[#2EAFE4] transition-colors"
            onClick={closeMenu}
          >
            UI/UX
          </Link>
          <Link
            href="/contact"
            className="block px-4 py-2 hover:text-[#2EAFE4] transition-colors"
            onClick={closeMenu}
          >
            Contact Us
          </Link>
        </div>
      )}
    </div>
  );
}
