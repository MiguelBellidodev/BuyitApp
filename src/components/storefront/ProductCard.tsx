"use client";

import React from "react";
import { Plus, Eye, Check } from "lucide-react";
import { ProductType } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface ProductCardProps {
  product: ProductType;
  onOpenDetail: (product: ProductType) => void;
  onQuickAdd: (product: ProductType) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetail,
  onQuickAdd,
}) => {
  const isOutOfStock = product.stock <= 0;
  const hasVariants = product.variants && product.variants.length > 0;
  const mainImage = product.images[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";

  // Calcular descuento porcentual si tiene compareAtPrice
  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  return (
    <div className="group relative flex flex-col bg-white rounded-3xl p-3 border border-zinc-100 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Contenedor de Imagen con badges */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative w-full aspect-square rounded-2xl overflow-hidden bg-zinc-100 cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mainImage}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            isOutOfStock ? "grayscale opacity-60" : ""
          }`}
          loading="lazy"
        />

        {/* Badge de Ahorro / Descuento */}
        {discountPercent && !isOutOfStock && (
          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-[11px] font-black tracking-wide shadow-md">
            -{discountPercent}%
          </div>
        )}

        {/* Badge de Stock Dinámico */}
        {isOutOfStock ? (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow">
              Agotado
            </span>
          </div>
        ) : product.stock <= 5 ? (
          <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-lg bg-amber-500/90 text-white text-[10px] font-bold backdrop-blur-sm">
            ¡Últimas {product.stock} un.!
          </div>
        ) : null}

        {/* Botón flotante para Ver Detalle */}
        <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-zinc-700 shadow-sm">
            <Eye className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Información del Producto */}
      <div className="flex-1 flex flex-col justify-between pt-3">
        <div onClick={() => onOpenDetail(product)} className="cursor-pointer">
          <h3 className="font-bold text-zinc-900 text-sm sm:text-base leading-snug line-clamp-2 hover:text-buyit-purple transition-colors">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-xs text-zinc-500 line-clamp-1 mt-1">
              {product.description}
            </p>
          )}
        </div>

        {/* Precios y Botón de Acción */}
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-zinc-50">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-black text-zinc-950 text-base sm:text-lg">
                ${formatCurrency(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs text-zinc-400 line-through">
                  ${formatCurrency(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Botón táctil para agregar o abrir modal de variantes */}
          <button
            disabled={isOutOfStock}
            onClick={() => {
              if (hasVariants) {
                onOpenDetail(product);
              } else {
                onQuickAdd(product);
              }
            }}
            aria-label={hasVariants ? "Elegir opciones" : "Agregar al pedido"}
            className={`flex items-center justify-center gap-1 h-9 px-3.5 rounded-xl font-bold text-xs transition shadow-sm ${
              isOutOfStock
                ? "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                : "bg-buyit-dark hover:bg-zinc-800 text-white active:scale-95"
            }`}
          >
            {hasVariants ? (
              <span>Elegir</span>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
