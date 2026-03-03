"use client";

import React from "react";
import Link from "next/link";
import { Shield, Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navLinks = [
    { href: "/", label: "홈" },
    { href: "/recalls", label: "리콜 현황" },
    { href: "/ingredients", label: "유해 성분" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl no-underline">
          <Shield className="w-6 h-6" />
          <span className="font-serif">BabySafe</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-600 hover:text-primary transition-colors no-underline text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 토글"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden border-t bg-white px-4 py-2 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-gray-600 hover:text-primary no-underline text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
