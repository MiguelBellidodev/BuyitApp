"use client";

import React from "react";
import { Sparkles, ShieldCheck, Zap, HeartHandshake } from "lucide-react";

const TRUSTED_BRANDS = [
  "Urban Style Co.",
  "Café de Especialidad Aura",
  "Nordic Deco & Home",
  "Boutique Valentina",
  "Optica Visión Moderna",
  "Dulce Deleite Pastelería",
  "Barbería San Telmo",
];

export const SocialProof: React.FC = () => {
  return (
    <section className="relative py-12 px-4 border-y border-white/10 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Métrica Destacada en Vidrio */}
        <div className="max-w-2xl mx-auto p-6 sm:p-7 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.3)] text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold mb-1">
            <Zap className="w-3.5 h-3.5" />
            <span>Volumen Transaccional Verificado</span>
          </div>
          <p className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            +$150.000.000
          </p>
          <p className="text-xs sm:text-sm text-zinc-400 font-medium">
            procesados en ventas por WhatsApp este mes a través de buyit
          </p>
        </div>

        {/* Marcas / Tiendas que confían */}
        <div className="text-center space-y-4 pt-2">
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
            Marcas y emprendimientos que escalan sus ventas a diario
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 opacity-70 hover:opacity-95 transition-opacity">
            {TRUSTED_BRANDS.map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 py-1.5 px-3 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-md"
              >
                <div className="w-2 h-2 rounded-full bg-buyit-coral/80" />
                <span className="text-xs sm:text-sm font-bold text-zinc-300">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
