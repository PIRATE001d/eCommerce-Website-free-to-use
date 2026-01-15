"use client";

import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";
import { useUI } from "@/context/UIContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
];

export function Navbar() {
  const { openSearch, openCart } = useUI();

  return (
    <header className="sticky top-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container-custom h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
          LUXE INTERIORS
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-[0.15em] font-medium text-text-primary hover:text-text-muted transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <button 
            onClick={openSearch}
            className="text-text-primary hover:text-text-muted transition-colors"
          >
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>
          <Link href="/login" className="text-text-primary hover:text-text-muted transition-colors">
            <User className="w-5 h-5 stroke-[1.5]" />
          </Link>
          <button 
            onClick={openCart}
            className="text-text-primary hover:text-text-muted transition-colors relative"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-accent-color text-[8px] text-white">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
