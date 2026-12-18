"use client";

import React from "react";
import { X, Clock, Phone, MessageSquare, Instagram, MapPin } from "lucide-react";
import { StoreType } from "@/types";

interface StoreInfoModalProps {
  store: StoreType;
  isOpen: boolean;
  onClose: () => void;
}

export const StoreInfoModal: React.FC<StoreInfoModalProps> = ({
  store,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const cleanPhone = store.phone.replace(/\D/g, "");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-zinc-100 overflow-hidden">
        {/* Header con gradiente suave */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-buyit-coral to-buyit-indigo flex items-center justify-center text-white font-bold shadow-md">
              {store.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 text-lg leading-tight">
                {store.name}
              </h3>
              <p className="text-xs text-zinc-500">Información del comercio</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-600 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contenido con accesos directos */}
        <div className="py-4 space-y-3.5">
          {/* Horarios */}
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
            <Clock className="w-5 h-5 text-buyit-purple mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Horarios de Atención
              </p>
              <p className="text-sm font-medium text-zinc-800 mt-0.5">
                {store.schedule || "Lunes a Sábados: 10:00 a 20:00 hs"}
              </p>
            </div>
          </div>

          {/* Dirección */}
          {store.address && (
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
              <MapPin className="w-5 h-5 text-buyit-coral mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Dirección
                </p>
                <p className="text-sm font-medium text-zinc-800 mt-0.5">
                  {store.address} {store.city ? `(${store.city})` : ""}
                </p>
              </div>
            </div>
          )}

          {/* Botones de Contacto Directo */}
          <div className="pt-2 space-y-2">
            <a
              href={`https://wa.me/${cleanPhone}?text=¡Hola!%20Tengo%20una%20consulta%20sobre%20la%20tienda.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Chatear por WhatsApp
            </a>

            <a
              href={`tel:${cleanPhone}`}
              className="flex items-center justify-center gap-2.5 w-full py-3 px-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-sm transition shadow-sm"
            >
              <Phone className="w-4 h-4" />
              Llamar a la Tienda
            </a>

            {store.instagram && (
              <a
                href={`https://instagram.com/${store.instagram.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-95 text-white font-semibold text-sm transition shadow-sm"
              >
                <Instagram className="w-4 h-4" />
                Seguir en Instagram (@{store.instagram.replace("@", "")})
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
