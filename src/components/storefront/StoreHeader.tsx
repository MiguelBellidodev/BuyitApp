"use client";

import React, { useState } from "react";
import { Search, ShoppingBag, Info, MapPin, Instagram, X } from "lucide-react";
import { StoreType } from "@/types";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import { useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import { StoreInfoModal } from "./StoreInfoModal";
import { LocationModal } from "./LocationModal";

interface StoreHeaderProps {
  store: StoreType;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export const StoreHeader: React.FC<StoreHeaderProps> = ({
  store,
  searchTerm,
  onSearchChange,
}) => {
  const [showInfo, setShowInfo] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const { getTotalItems, getSubtotal, setIsOpen } = useCartStore();

  const totalItems = getTotalItems();
  const subtotal = getSubtotal();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-sm transition-all">
        <div className="max-w-5xl mx-auto px-4 py-3">
          {/* Fila Superior: Marca y Acciones */}
          <div className="flex items-center justify-between gap-4">
            {/* Logo de Marca / Tienda o Fallback de Nombre */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {store.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={store.logoUrl}
                  alt={store.name}
                  className="w-10 h-10 rounded-2xl object-cover shadow-sm border border-zinc-100 shrink-0"
                />
              ) : (
                <div
                  style={{ backgroundColor: store.accentColor || "#6366F1" }}
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-black text-base shadow-sm shrink-0"
                >
                  {store.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="flex flex-col">
                <h1 className="text-xs sm:text-sm font-black text-zinc-900 leading-tight line-clamp-1">
                  {store.name}
                </h1>
                <p className="text-[10px] sm:text-[11px] text-zinc-500 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Abierto ahora
                </p>
              </div>
            </div>

            {/* Accesos rápidos e ícono de carrito */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => setShowInfo(true)}
                title="Horarios y contacto"
                className="w-9 h-9 rounded-2xl bg-zinc-50 hover:bg-zinc-100 text-zinc-700 flex items-center justify-center transition border border-zinc-200/60"
              >
                <Info className="w-4 h-4 text-zinc-600" />
              </button>

              <button
                onClick={() => setShowLocation(true)}
                title="Ubicación"
                className="w-9 h-9 rounded-2xl bg-zinc-50 hover:bg-zinc-100 text-zinc-700 flex items-center justify-center transition border border-zinc-200/60"
              >
                <MapPin className="w-4 h-4 text-zinc-600" />
              </button>

              {store.instagram && (
                <a
                  href={`https://instagram.com/${store.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  className="w-9 h-9 rounded-2xl bg-zinc-50 hover:bg-zinc-100 text-zinc-700 flex items-center justify-center transition border border-zinc-200/60"
                >
                  <Instagram className="w-4 h-4 text-zinc-600" />
                </a>
              )}

              {/* Botón flotante / disparador de Carrito en Header */}
              <button
                onClick={() => setIsOpen(true)}
                className="relative flex items-center gap-2 py-2 px-3.5 rounded-2xl bg-buyit-dark hover:bg-zinc-800 text-white font-medium text-xs sm:text-sm transition shadow-sm ml-1"
              >
                <ShoppingBag className="w-4 h-4 text-buyit-coral" />
                <span className="hidden md:inline font-bold">
                  ${formatCurrency(subtotal)}
                </span>
                {totalItems > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-[11px] font-black flex items-center justify-center shadow-sm">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Fila Inferior: Buscador con Debounce en vivo */}
          <div className="mt-3 relative">
            <div className="relative flex items-center w-full">
              <Search className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar por producto, color o prenda..."
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-100/80 focus:bg-white text-zinc-900 text-sm placeholder:text-zinc-400 border border-transparent focus:border-buyit-indigo focus:outline-none transition"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 p-1 rounded-full text-zinc-400 hover:text-zinc-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Modales informativos */}
      <StoreInfoModal
        store={store}
        isOpen={showInfo}
        onClose={() => setShowInfo(false)}
      />
      <LocationModal
        store={store}
        isOpen={showLocation}
        onClose={() => setShowLocation(false)}
      />
    </>
  );
};
