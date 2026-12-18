"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Menu, X } from "lucide-react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Barra Píldora de Vidrio Premium (Glassmorphism) */}
        <nav
          className={`w-full py-2.5 px-4 sm:px-6 rounded-full transition-all duration-300 flex items-center justify-between border backdrop-blur-xl ${
            scrolled
              ? "bg-[#0D0B1C]/80 border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-white/[0.04] border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
          }`}
        >
          {/* Logo buyit con Identidad Oficial */}
          <Link href="/" className="flex items-center gap-2 group">
            <BuyitLogo variant="full" size="md" theme="dark" />
          </Link>

          {/* Enlaces Centrales Desktop */}
          <div className="hidden md:flex items-center gap-7 text-xs font-semibold text-zinc-300">
            <a
              href="#caracteristicas"
              className="hover:text-white transition-colors py-1"
            >
              Características
            </a>
            <a
              href="#como-funciona"
              className="hover:text-white transition-colors py-1"
            >
              Cómo funciona
            </a>
            <a
              href="#precios"
              className="hover:text-white transition-colors py-1"
            >
              Precios
            </a>
            <a
              href="#faq"
              className="hover:text-white transition-colors py-1"
            >
              FAQ
            </a>
          </div>

          {/* Botones de Acción */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-full text-xs font-bold text-zinc-300 hover:text-white hover:bg-white/10 transition"
            >
              Iniciar sesión
            </Link>

            <Link
              href="/onboarding"
              className="relative group overflow-hidden px-5 py-2.5 rounded-full bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white font-bold text-xs shadow-[0_0_20px_rgba(217,70,239,0.35)] hover:shadow-[0_0_28px_rgba(217,70,239,0.6)] active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span className="relative z-10">Crear tienda gratis</span>
              <ArrowRight className="w-3.5 h-3.5 relative z-10 group-hover:translate-x-0.5 transition-transform" />
              {/* Shimmer light effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </Link>
          </div>

          {/* Disparador Menú Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-zinc-300 hover:text-white p-1"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Menú Desplegable Mobile */}
      {mobileMenuOpen && (
        <div className="max-w-md mx-auto mt-2 p-5 rounded-3xl bg-[#0D0B1C]/95 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-4 md:hidden pointer-events-auto animate-fade-in text-white text-sm font-semibold">
          <div className="flex flex-col gap-3">
            <a
              href="#caracteristicas"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-white/5 rounded-xl transition"
            >
              Características
            </a>
            <a
              href="#como-funciona"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-white/5 rounded-xl transition"
            >
              Cómo funciona
            </a>
            <a
              href="#precios"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-white/5 rounded-xl transition"
            >
              Precios
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-white/5 rounded-xl transition"
            >
              Preguntas Frecuentes
            </a>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-2xl bg-white/10 text-center font-bold text-xs"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/onboarding"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-center font-bold text-xs shadow-lg"
            >
              Crear tienda gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
