"use client";

import React, { useState, useEffect } from "react";
import { X, Plus, Minus, Check, ZoomIn, AlertCircle } from "lucide-react";
import { ProductType } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";

interface ProductDetailModalProps {
  product: ProductType | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const { addItem } = useCartStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [observations, setObservations] = useState("");

  // Reiniciar estado cuando cambia el producto
  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setIsZoomed(false);
      setQuantity(1);
      setObservations("");

      // Agrupar variantes por tipo y preseleccionar la primera disponible con stock
      if (product.variants && product.variants.length > 0) {
        const initialVariants: Record<string, string> = {};
        const variantTypes = Array.from(new Set(product.variants.map((v) => v.type)));

        variantTypes.forEach((type) => {
          const firstInStock = product.variants?.find((v) => v.type === type && v.stock > 0);
          if (firstInStock) {
            initialVariants[type] = firstInStock.value;
          } else {
            const firstAny = product.variants?.find((v) => v.type === type);
            if (firstAny) initialVariants[type] = firstAny.value;
          }
        });

        setSelectedVariants(initialVariants);
      } else {
        setSelectedVariants({});
      }
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const isOutOfStock = product.stock <= 0;
  const currentImage = product.images[selectedImageIndex] || product.images[0] || "";

  // Agrupar variantes por tipo
  const variantGroups: Record<string, typeof product.variants> = {};
  if (product.variants) {
    product.variants.forEach((v) => {
      if (!variantGroups[v.type]) {
        variantGroups[v.type] = [];
      }
      variantGroups[v.type]?.push(v);
    });
  }

  // Calcular precio total sumando modificadores de variantes
  let unitPrice = product.price;
  if (product.variants) {
    Object.entries(selectedVariants).forEach(([type, value]) => {
      const variantObj = product.variants?.find((v) => v.type === type && v.value === value);
      if (variantObj) {
        unitPrice += variantObj.priceModifier || 0;
      }
    });
  }

  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    addItem({
      productId: product.id,
      name: product.name,
      price: unitPrice,
      image: currentImage,
      quantity,
      selectedVariants,
      observations: observations.trim() || undefined,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in p-0 sm:p-4">
      {/* Drawer / Modal Container */}
      <div className="relative w-full max-w-xl max-h-[92vh] sm:max-h-[88vh] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-zinc-100 animate-slide-up">
        {/* Header con botón de cierre */}
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-zinc-700 shadow-md flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-6 space-y-5 pb-28">
          {/* Galería de Imágenes con Zoom */}
          <div className="space-y-3">
            <div
              className={`relative w-full aspect-square rounded-2xl overflow-hidden bg-zinc-100 cursor-zoom-in ${
                isZoomed ? "cursor-zoom-out" : ""
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentImage}
                alt={product.name}
                className={`w-full h-full object-cover transition-all duration-300 ${
                  isZoomed ? "scale-150" : "scale-100"
                }`}
              />

              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{isZoomed ? "Reducir" : "Zoom"}</span>
              </div>
            </div>

            {/* Miniaturas de la Galería */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedImageIndex(idx);
                      setIsZoomed(false);
                    }}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition ${
                      selectedImageIndex === idx
                        ? "border-buyit-purple shadow-sm"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información Principal */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              {/* Indicador de Stock Dinámico */}
              {isOutOfStock ? (
                <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                  Agotado
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  {product.stock} unidades disponibles
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 leading-tight">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-zinc-950">
                ${formatCurrency(unitPrice)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > unitPrice && (
                <span className="text-sm text-zinc-400 line-through">
                  ${formatCurrency(product.compareAtPrice)}
                </span>
              )}
            </div>

            {product.description && (
              <p className="text-sm text-zinc-600 mt-3 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            )}
          </div>

          {/* Selector Táctil de Variantes (Colores, Talles, Aromas) */}
          {Object.entries(variantGroups).map(([type, variants]) => (
            <div key={type} className="pt-2 border-t border-zinc-100">
              <label className="block text-xs font-bold text-zinc-900 uppercase tracking-wider mb-2">
                {type}:{" "}
                <span className="text-buyit-purple normal-case font-semibold">
                  {selectedVariants[type]}
                </span>
              </label>

              <div className="flex flex-wrap gap-2">
                {variants?.map((v) => {
                  const isSelected = selectedVariants[type] === v.value;
                  const isVariantOutOfStock = v.stock <= 0;

                  return (
                    <button
                      key={v.id}
                      disabled={isVariantOutOfStock}
                      onClick={() =>
                        setSelectedVariants((prev) => ({
                          ...prev,
                          [type]: v.value,
                        }))
                      }
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 border ${
                        isSelected
                          ? "bg-buyit-dark text-white border-buyit-dark shadow-sm"
                          : isVariantOutOfStock
                          ? "bg-zinc-100 text-zinc-300 border-zinc-200 line-through cursor-not-allowed"
                          : "bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-50"
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-buyit-coral" />}
                      <span>{v.value}</span>
                      {v.priceModifier > 0 && (
                        <span className="text-[10px] text-zinc-400">
                          (+${formatCurrency(v.priceModifier)})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Campo Opcional de Observaciones (Límite 150 caracteres) */}
          <div className="pt-2 border-t border-zinc-100">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                Aclaraciones / Observaciones (Opcional)
              </label>
              <span
                className={`text-[11px] font-medium ${
                  observations.length >= 150 ? "text-red-500 font-bold" : "text-zinc-400"
                }`}
              >
                {observations.length}/150
              </span>
            </div>
            <textarea
              maxLength={150}
              rows={2}
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Ej: Si no hay en negro, envolver para regalo, etc."
              className="w-full p-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:border-buyit-indigo focus:bg-white text-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none transition resize-none"
            />
          </div>

          {/* Selector de Cantidad */}
          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
              Cantidad:
            </span>

            <div className="flex items-center gap-3 bg-zinc-100 p-1 rounded-2xl">
              <button
                disabled={quantity <= 1 || isOutOfStock}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-xl bg-white hover:bg-zinc-200 text-zinc-700 flex items-center justify-center font-bold disabled:opacity-40 transition shadow-sm"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-black text-sm text-zinc-900">
                {quantity}
              </span>
              <button
                disabled={quantity >= product.stock || isOutOfStock}
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="w-8 h-8 rounded-xl bg-white hover:bg-zinc-200 text-zinc-700 flex items-center justify-center font-bold disabled:opacity-40 transition shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Barra Inferior Flotante Sticky con "Agregar al pedido | $Total" */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-zinc-100 flex items-center gap-3">
          <button
            disabled={isOutOfStock}
            onClick={handleAddToCart}
            className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm sm:text-base flex items-center justify-between shadow-lg transition active:scale-[0.98] ${
              isOutOfStock
                ? "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                : "bg-buyit-dark hover:bg-zinc-900 text-white"
            }`}
          >
            <span>{isOutOfStock ? "Producto Agotado" : "Agregar al pedido"}</span>
            <span className="text-buyit-coral font-black">
              ${formatCurrency(totalPrice)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
