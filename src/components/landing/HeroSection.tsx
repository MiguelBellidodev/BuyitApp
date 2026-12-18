"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import {
  Sparkles,
  ArrowRight,
  Play,
  TrendingUp,
  CreditCard,
  PackageCheck,
  CheckCircle2,
  X,
  ShoppingBag,
} from "lucide-react";

export const HeroSection: React.FC = () => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden">
      {/* Esferas de Luz Difusas (Radial Glow Orbs de Fondo) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[450px] bg-gradient-to-tr from-buyit-coral/20 via-buyit-magenta/25 to-buyit-indigo/20 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-buyit-indigo/15 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-40 left-10 w-80 h-80 bg-buyit-coral/15 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 relative z-10 text-center space-y-7">
        {/* Badge Superior Tipo Píldora */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-xl text-xs font-semibold text-zinc-300 shadow-inner hover:border-white/25 transition">
          <Sparkles className="w-3.5 h-3.5 text-buyit-coral animate-pulse" />
          <span>✨ La plataforma definitiva de WhatsApp Commerce</span>
        </div>

        {/* Título Principal de Alto Impacto */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl mx-auto leading-[1.08]">
          Vendé mejor y multiplica tus pedidos sin pagar{" "}
          <span className="bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo bg-clip-text text-transparent">
            comisiones por venta.
          </span>
        </h1>

        {/* Subtítulo */}
        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Convertí las conversaciones sueltas de WhatsApp en un catálogo automatizado con
          cobro online, control de stock y seguimiento en tiempo real.
        </p>

        {/* Doble CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          {/* Botón Principal con Gradiente y Glow */}
          <Link
            href="/onboarding"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(217,70,239,0.4)] hover:shadow-[0_0_40px_rgba(217,70,239,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all group"
          >
            <span>Comenzar prueba gratis de 14 días</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Botón Secundario con Reproducción de Video Demo */}
          <button
            onClick={() => setVideoModalOpen(true)}
            className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 backdrop-blur-xl text-zinc-200 font-bold text-sm flex items-center justify-center gap-2.5 transition active:scale-[0.98]"
          >
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-buyit-coral">
              <Play className="w-3 h-3 fill-current ml-0.5" />
            </div>
            <span>Ver video demo (2 min)</span>
          </button>
        </div>

        {/* ============================================================== */}
        {/* MOCKUP CENTRAL FLOTANTE (SMARTPHONE 3D/CSS + VIDRIO) */}
        {/* ============================================================== */}
        <div className="pt-10 sm:pt-14 relative max-w-3xl mx-auto">
          {/* Tarjeta Flotante Izquierda: +45% en ticket promedio */}
          <div className="hidden lg:flex absolute -left-12 top-24 z-20 items-center gap-3 p-4 rounded-3xl bg-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-[0_16px_32px_rgba(0,0,0,0.5)] animate-pulse-subtle">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-inner">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-sm font-black text-white leading-tight">+45%</p>
              <p className="text-[11px] text-zinc-400 font-medium">En ticket promedio</p>
            </div>
          </div>

          {/* Tarjeta Flotante Derecha Superior: Cobro automático Mercado Pago */}
          <div className="hidden lg:flex absolute -right-10 top-16 z-20 items-center gap-3 p-4 rounded-3xl bg-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-[0_16px_32px_rgba(0,0,0,0.5)]">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center shadow-inner">
              <CreditCard className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-bold text-white">Mercado Pago</p>
                <CheckCircle2 className="w-3 h-3 text-sky-400" />
              </div>
              <p className="text-[11px] text-zinc-400">Cobro automático e instantáneo</p>
            </div>
          </div>

          {/* Tarjeta Flotante Derecha Inferior: Stock en tiempo real */}
          <div className="hidden lg:flex absolute -right-6 bottom-16 z-20 items-center gap-3 p-4 rounded-3xl bg-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-[0_16px_32px_rgba(0,0,0,0.5)]">
            <div className="w-11 h-11 rounded-2xl bg-buyit-purple/20 text-buyit-purple flex items-center justify-center shadow-inner">
              <PackageCheck className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white">Stock en tiempo real</p>
              <p className="text-[11px] text-emerald-400 font-bold">● Sincronizado en vivo</p>
            </div>
          </div>

          {/* Marco del Smartphone en CSS con Glassmorphism */}
          <div className="relative mx-auto w-[280px] sm:w-[320px] rounded-[44px] p-3 bg-gradient-to-b from-white/20 via-white/5 to-white/10 border border-white/25 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
            {/* Notch / Speaker */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-4 rounded-full bg-black/80 z-30" />

            {/* Pantalla del Celular */}
            <div className="relative rounded-[36px] overflow-hidden bg-[#FAFAFC] text-zinc-900 border border-zinc-200/50 shadow-inner">
              {/* Header de la tienda de ejemplo */}
              <div className="bg-white p-3.5 pt-8 border-b border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BuyitLogo variant="icon" size="sm" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-zinc-900 leading-none">Urban Style</p>
                    <p className="text-[9px] text-emerald-600 font-semibold mt-0.5">● Abierto ahora</p>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600">
                  <ShoppingBag className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Categorías simuladas */}
              <div className="p-3 flex gap-1.5 overflow-hidden">
                <span className="px-2.5 py-1 rounded-xl bg-zinc-900 text-white text-[10px] font-bold">
                  Todos
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-white border border-zinc-200 text-zinc-700 text-[10px] font-medium flex items-center gap-1">
                  Remeras
                  <span className="px-1 py-0.2 rounded bg-buyit-coral text-white text-[8px] font-black">
                    -50%
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-white border border-zinc-200 text-zinc-700 text-[10px] font-medium">
                  Hoodies
                </span>
              </div>

              {/* Grid de 2 productos destacados */}
              <div className="p-3 grid grid-cols-2 gap-2 text-left">
                {/* Producto 1 */}
                <div className="bg-white p-2 rounded-2xl border border-zinc-100 shadow-xs">
                  <div className="aspect-square rounded-xl bg-zinc-100 overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&fit=crop"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-lg bg-buyit-coral text-white text-[8px] font-black">
                      -42%
                    </span>
                  </div>
                  <p className="font-bold text-[11px] text-zinc-900 mt-1.5 truncate">
                    Remera Acid Washed
                  </p>
                  <p className="text-xs font-black text-zinc-950 mt-0.5">$18.500</p>
                </div>

                {/* Producto 2 */}
                <div className="bg-white p-2 rounded-2xl border border-zinc-100 shadow-xs">
                  <div className="aspect-square rounded-xl bg-zinc-100 overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&fit=crop"
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 left-1 px-1 py-0.5 rounded-md bg-amber-500/90 text-white text-[8px] font-bold">
                      Últimas 3 un.
                    </span>
                  </div>
                  <p className="font-bold text-[11px] text-zinc-900 mt-1.5 truncate">
                    Hoodie Cyberpunk
                  </p>
                  <p className="text-xs font-black text-zinc-950 mt-0.5">$45.000</p>
                </div>
              </div>

              {/* Botón flotante inferior de pedido */}
              <div className="p-3 pt-0">
                <div className="w-full py-2.5 px-3 rounded-xl bg-zinc-900 text-white text-[11px] font-bold flex items-center justify-between shadow-md">
                  <span>Ver Pedido (2)</span>
                  <span className="text-buyit-coral font-black">$63.500</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Interactivo de Video Demo */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#0D0B1C] rounded-3xl p-6 border border-white/20 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-buyit-coral fill-current" />
                <h3 className="font-bold text-white text-base">Demostración en Vivo de buyit</h3>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Player o Placeholder Estilizado */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex flex-col items-center justify-center p-6 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-buyit-coral to-buyit-indigo flex items-center justify-center text-white shadow-xl">
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
              <p className="text-sm font-bold text-white">
                Cómo armar un catálogo y recibir pedidos de WhatsApp en 2 minutos
              </p>
              <p className="text-xs text-zinc-400 max-w-sm">
                Descubre cómo nuestros comerciantes automatizan sus cobros con Mercado Pago y ordenan sus despachos con el tablero Kanban.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Link
                href="/urban-style"
                target="_blank"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition"
              >
                Explorar Tienda Demo
              </Link>
              <Link
                href="/onboarding"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-buyit-coral to-buyit-indigo text-white text-xs font-bold shadow-md transition"
              >
                Comenzar Gratis
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
