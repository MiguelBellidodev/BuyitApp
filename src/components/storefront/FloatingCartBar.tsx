"use client";

import React from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";

export const FloatingCartBar: React.FC = () => {
  const { getTotalItems, getSubtotal, setIsOpen } = useCartStore();
  const totalItems = getTotalItems();
  const subtotal = getSubtotal();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 px-4 pointer-events-none animate-slide-up">
      <div className="max-w-md mx-auto pointer-events-auto">
        <button
          onClick={() => setIsOpen(true)}
          className="w-full py-3.5 px-5 rounded-2xl bg-buyit-dark text-white shadow-2xl flex items-center justify-between border border-white/10 hover:bg-zinc-900 active:scale-[0.98] transition-all group"
        >
          {/* Contador y Badge */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                <ShoppingBag className="w-5 h-5 text-buyit-coral" />
              </div>
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-[11px] font-black flex items-center justify-center shadow-md">
                {totalItems}
              </span>
            </div>

            <div className="text-left">
              <p className="text-[11px] text-zinc-400 font-medium leading-none">
                {totalItems === 1 ? "1 producto seleccionado" : `${totalItems} productos`}
              </p>
              <p className="text-base font-black text-white leading-tight mt-1">
                ${formatCurrency(subtotal)}
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-xl group-hover:bg-buyit-coral transition-colors">
            <span>Ver Pedido</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      </div>
    </div>
  );
};
