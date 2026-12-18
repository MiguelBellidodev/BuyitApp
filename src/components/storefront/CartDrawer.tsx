"use client";

import React from "react";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

interface CartDrawerProps {
  storeSlug: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ storeSlug }) => {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getSubtotal } =
    useCartStore();

  if (!isOpen) return null;

  const subtotal = getSubtotal();

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col overflow-hidden animate-slide-left">
        {/* Header del Carrito */}
        <div className="p-4 sm:p-5 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-buyit-dark text-white flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-buyit-coral" />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 text-base">Tu Pedido</h3>
              <p className="text-xs text-zinc-500">
                {items.length === 1 ? "1 ítem" : `${items.length} ítems en el carrito`}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista de Productos en el Carrito */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-3xl bg-zinc-100 flex items-center justify-center text-zinc-400 mb-3">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-bold text-zinc-800 text-base">Tu carrito está vacío</p>
              <p className="text-xs text-zinc-500 max-w-xs mt-1">
                Explora el catálogo y agrega los productos que te gusten para enviar tu pedido.
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="mt-5 px-5 py-2.5 rounded-2xl bg-buyit-dark text-white text-xs font-bold hover:bg-zinc-800 transition"
              >
                Volver al catálogo
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.itemKey}
                className="flex gap-3 p-3 rounded-2xl bg-zinc-50 border border-zinc-100/80 relative"
              >
                {/* Imagen del producto */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white"
                />

                {/* Detalles del Ítem */}
                <div className="flex-1 min-w-0 pr-6">
                  <h4 className="font-bold text-zinc-900 text-xs sm:text-sm line-clamp-1">
                    {item.name}
                  </h4>

                  {/* Variantes seleccionadas */}
                  {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                    <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                      {Object.entries(item.selectedVariants)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" | ")}
                    </p>
                  )}

                  {/* Observaciones opcionales */}
                  {item.observations && (
                    <p className="text-[10px] text-zinc-500 italic mt-0.5 line-clamp-1">
                      Obs: &quot;{item.observations}&quot;
                    </p>
                  )}

                  {/* Precio y Selector de Cantidad */}
                  <div className="flex items-center justify-between mt-2.5">
                    <span className="font-black text-xs sm:text-sm text-zinc-950">
                      ${formatCurrency(item.price * item.quantity)}
                    </span>

                    <div className="flex items-center gap-2 bg-white rounded-xl border border-zinc-200 px-1.5 py-0.5">
                      <button
                        onClick={() => updateQuantity(item.itemKey, -1)}
                        className="w-5 h-5 flex items-center justify-center text-zinc-600 hover:text-black"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-zinc-800 min-w-[14px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.itemKey, 1)}
                        className="w-5 h-5 flex items-center justify-center text-zinc-600 hover:text-black"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Botón de eliminar */}
                <button
                  onClick={() => removeItem(item.itemKey)}
                  className="absolute top-2.5 right-2.5 p-1 text-zinc-400 hover:text-red-500 transition"
                  title="Eliminar producto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer del Carrito con Subtotal y Checkout */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-zinc-100 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Subtotal
              </span>
              <span className="text-xl font-black text-zinc-900">
                ${formatCurrency(subtotal)}
              </span>
            </div>

            <p className="text-[11px] text-zinc-400 text-center">
              El costo de envío y cupones se aplicarán en el siguiente paso.
            </p>

            <Link
              href={`/${storeSlug}/checkout`}
              onClick={() => setIsOpen(false)}
              className="w-full py-3.5 px-5 rounded-2xl bg-buyit-dark hover:bg-zinc-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98]"
            >
              <span>Continuar compra</span>
              <ArrowRight className="w-4 h-4 text-buyit-coral" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
