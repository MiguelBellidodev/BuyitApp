"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Heart } from "lucide-react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";

export const Footer: React.FC = () => {
  return (
    <footer className="relative pt-20 pb-12 px-4 border-t border-white/10 overflow-hidden bg-[#0A0817]">
      {/* Esfera de Luz Inferior */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-gradient-to-t from-buyit-magenta/20 to-transparent blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Banner Final de Conversión */}
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-center space-y-6 overflow-hidden">
          {/* Shimmer de luz */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-buyit-coral/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-buyit-indigo/20 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-buyit-coral" />
            <span>Únete a más de 500 comerciantes</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Empieza a vender por WhatsApp hoy mismo de forma profesional
          </h2>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto">
            Configura tu catálogo en minutos, automatiza tus cobros con Mercado Pago y multiplica tus conversiones sin comisiones por venta.
          </p>

          <div className="pt-2">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white font-black text-sm sm:text-base shadow-[0_0_30px_rgba(217,70,239,0.5)] hover:shadow-[0_0_40px_rgba(217,70,239,0.8)] hover:scale-105 active:scale-95 transition-all"
            >
              <span>Comenzar prueba gratis de 14 días</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Links del Footer */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs text-zinc-400 pt-6">
          <div className="space-y-3">
            <BuyitLogo variant="full" size="md" theme="dark" />
            <p className="text-[11px] text-zinc-500 leading-relaxed">
              La plataforma definitiva de WhatsApp Commerce & Catálogos Digitales Inteligentes.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white text-xs uppercase tracking-wider">
              Producto
            </p>
            <ul className="space-y-1.5">
              <li>
                <a href="#caracteristicas" className="hover:text-white transition">
                  Catálogo Inteligente
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-white transition">
                  Checkout WhatsApp
                </a>
              </li>
              <li>
                <a href="#precios" className="hover:text-white transition">
                  Planes y Precios
                </a>
              </li>
              <li>
                <Link href="/urban-style" className="hover:text-white transition">
                  Tienda Demo en Vivo
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white text-xs uppercase tracking-wider">
              Recursos
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/login" className="hover:text-white transition">
                  Merchant Panel
                </Link>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Guía de Despliegue
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  API & Webhooks
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white text-xs uppercase tracking-wider">
              Legal & Soporte
            </p>
            <ul className="space-y-1.5">
              <li>
                <a href="#" className="hover:text-white transition">
                  Términos del Servicio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Soporte por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Fila Inferior Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© 2026 buyit Inc. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Diseñado con <Heart className="w-3 h-3 text-buyit-coral fill-current" /> para emprendedores de alto impacto.
          </p>
        </div>
      </div>
    </footer>
  );
};
