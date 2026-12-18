"use client";

import React from "react";
import { StoreType } from "@/types";
import { Sparkles, ArrowRight, Tag, Flame } from "lucide-react";

interface StoreHeroBannerProps {
  store: StoreType;
}

export const StoreHeroBanner: React.FC<StoreHeroBannerProps> = ({ store }) => {
  // El Banner Hero Publicitario es exclusivo de los planes Especialista y PRO
  const isEligiblePlan = store.plan === "ESPECIALISTA" || store.plan === "PRO";
  const isActive = store.heroBannerActive !== false;

  if (!isEligiblePlan || !isActive) {
    return null;
  }

  const bgImage =
    store.heroBannerImage ||
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80";
  const title = store.heroBannerTitle || "Nueva Colección & Ofertas Destacadas";
  const subtitle =
    store.heroBannerSubtitle ||
    "Explora nuestras últimas novedades y haz tu pedido con entrega inmediata.";
  const badge = store.heroBannerBadge || "PROMOCIÓN EXCLUSIVA";
  const ctaText = store.heroBannerCtaText || "Ver Catálogo Completo";
  const ctaLink = store.heroBannerCtaLink || "#catalogo";

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (ctaLink.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(ctaLink);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 pt-3 pb-2">
      <div className="relative rounded-3xl overflow-hidden shadow-xl min-h-[260px] sm:min-h-[320px] md:min-h-[360px] flex items-center p-6 sm:p-10 border border-black/10 group">
        {/* Imagen de Fondo con Zoom sutil en hover */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${bgImage}')` }}
        />

        {/* Degradado Oscuro de Alto Contraste */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/35 backdrop-blur-[1px]" />

        {/* Resplandor del Color de Marca */}
        <div
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-[100px] opacity-40 pointer-events-none"
          style={{ backgroundColor: store.accentColor || "#6366F1" }}
        />

        {/* Contenido Publicitario */}
        <div className="relative z-10 max-w-xl space-y-3.5 text-white">
          {/* Badge de Campaña */}
          {badge && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[10px] sm:text-xs font-black uppercase tracking-wider text-white shadow-sm">
              <Flame className="w-3.5 h-3.5 text-buyit-coral fill-buyit-coral" />
              <span>{badge}</span>
            </div>
          )}

          {/* Título Principal de la Promoción */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.1] drop-shadow-md">
            {title}
          </h2>

          {/* Bajada / Subtítulo */}
          {subtitle && (
            <p className="text-xs sm:text-sm md:text-base text-zinc-200 font-medium leading-relaxed max-w-lg line-clamp-3">
              {subtitle}
            </p>
          )}

          {/* Botón Call To Action */}
          <div className="pt-2">
            <a
              href={ctaLink}
              onClick={handleCtaClick}
              className="inline-flex items-center gap-2 px-6 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-lg active:scale-95 group/btn"
              style={{
                backgroundColor: store.accentColor || "#6366F1",
                color: "#FFFFFF",
              }}
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Etiqueta flotante inferior derecha */}
        <div className="absolute bottom-3 right-4 hidden sm:flex items-center gap-1.5 text-[10px] font-bold text-white/70 uppercase tracking-widest bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <Sparkles className="w-3 h-3 text-buyit-coral" />
          <span>Tienda Oficial</span>
        </div>
      </div>
    </div>
  );
};
