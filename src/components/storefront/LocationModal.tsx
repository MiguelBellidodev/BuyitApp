"use client";

import React from "react";
import { X, MapPin, Navigation, ExternalLink } from "lucide-react";
import { StoreType } from "@/types";

interface LocationModalProps {
  store: StoreType;
  isOpen: boolean;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  store,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const mapsUrl =
    store.googleMapsUrl ||
    `https://maps.google.com/?q=${encodeURIComponent(
      `${store.address || ""} ${store.city || ""}`
    )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-zinc-100 overflow-hidden">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-buyit-coral/10 text-buyit-coral flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 text-lg">Ubicación del Local</h3>
              <p className="text-xs text-zinc-500">¿Cómo llegar a retirar tu pedido?</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-4">
          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-1">
            <p className="text-sm font-semibold text-zinc-900">
              {store.address || "Dirección a coordinar con la tienda"}
            </p>
            {store.city && <p className="text-xs text-zinc-500">{store.city}</p>}
          </div>

          {/* Mapa embebido o tarjeta ilustrativa */}
          <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 flex items-center justify-center">
            <iframe
              title="Google Maps Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                `${store.address || "Buenos Aires"} ${store.city || ""}`
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            />
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-2xl bg-buyit-dark hover:bg-zinc-800 text-white font-semibold text-sm transition shadow-sm"
          >
            <Navigation className="w-4 h-4 text-buyit-coral" />
            Abrir en Google Maps / Waze
            <ExternalLink className="w-3.5 h-3.5 ml-1 text-zinc-400" />
          </a>
        </div>
      </div>
    </div>
  );
};
