"use client";

import React from "react";
import { UploadCloud, Share2, ShoppingCart, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    number: "01",
    title: "Cargá tu catálogo en minutos",
    description:
      "Sube tus fotos en alta definición, define precios tachados con descuento, variantes de talles o colores y controla el stock con ayuda de IA.",
    icon: UploadCloud,
    accent: "from-buyit-coral to-buyit-magenta",
    badge: "Fácil & Rápido",
  },
  {
    number: "02",
    title: "Compartí tu enlace inteligente",
    description:
      "Poné tu link personalizado (ej: buyit.app/tu-tienda) en tu biografía de Instagram, estados de WhatsApp, campañas de TikTok o código QR en el local.",
    icon: Share2,
    accent: "from-buyit-magenta to-buyit-purple",
    badge: "Omnicanal",
  },
  {
    number: "03",
    title: "Recibí pedidos listos para cobrar",
    description:
      "El cliente selecciona variantes, calcula su envío y te envía el pedido estructurado por WhatsApp con link de cobro automático de Mercado Pago o datos de transferencia.",
    icon: ShoppingCart,
    accent: "from-buyit-purple to-buyit-indigo",
    badge: "Sin Fricción",
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="como-funciona" className="py-24 px-4 relative">
      {/* Fondo difuso */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[350px] bg-buyit-purple/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-14 relative z-10">
        {/* Cabecera */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-buyit-coral" />
            <span>Simplicidad Operativa</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Cómo funciona en 3 simples pasos
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Diseñado para que cualquier comerciante empiece a vender en el día sin conocimientos técnicos.
          </p>
        </div>

        {/* 3 Tarjetas de Cristal con Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;

            return (
              <div
                key={idx}
                className="group relative p-7 sm:p-8 rounded-3xl bg-white/[0.05] backdrop-blur-2xl border border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.4)] hover:border-white/30 hover:bg-white/[0.08] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Glow de esquina en hover */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-tr from-transparent via-white/5 to-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div className="space-y-6">
                  {/* Fila Superior: Número Grande Estilizado y Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-4xl sm:text-5xl font-black tracking-tighter text-white/20 group-hover:text-white/40 transition-colors font-mono">
                      {step.number}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-[11px] font-bold border border-white/10">
                      {step.badge}
                    </span>
                  </div>

                  {/* Icono con Gradiente */}
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${step.accent} p-0.5 shadow-lg group-hover:scale-105 transition-transform`}
                  >
                    <div className="w-full h-full rounded-[14px] bg-[#0D0B1C]/80 backdrop-blur-md flex items-center justify-center text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Título y Descripción */}
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-1.5 text-xs font-bold text-zinc-300 group-hover:text-buyit-coral transition-colors">
                  <span>Ver detalle del paso</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Intermedio */}
        <div className="text-center pt-4">
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-300 hover:text-white underline underline-offset-4"
          >
            ¿Listo para empezar? Registra tu tienda en 2 minutos →
          </Link>
        </div>
      </div>
    </section>
  );
};
