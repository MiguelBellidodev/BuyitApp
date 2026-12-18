"use client";

import React from "react";
import { CategoryType } from "@/types";
import { Sparkles } from "lucide-react";

interface CategoryGridProps {
  categories: CategoryType[];
  selectedCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-zinc-900 tracking-tight">
          Explorar Categorías
        </h2>
        {selectedCategoryId && (
          <button
            onClick={() => onSelectCategory(null)}
            className="text-xs font-semibold text-buyit-purple hover:underline"
          >
            Ver todas
          </button>
        )}
      </div>

      {/* Grid deslizable en mobile, elegante en desktop */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x -mx-4 px-4 sm:mx-0 sm:px-0">
        {/* Píldora 'Todos' */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`shrink-0 snap-start px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5 border ${
            selectedCategoryId === null
              ? "bg-buyit-dark text-white border-buyit-dark shadow-md"
              : "bg-white text-zinc-700 border-zinc-200/80 hover:bg-zinc-50"
          }`}
        >
          <span>Todos</span>
        </button>

        {/* Categorías con sus Badges Dinámicos */}
        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(isSelected ? null : category.id)}
              className={`relative shrink-0 snap-start flex items-center gap-2.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition border shadow-xs ${
                isSelected
                  ? "bg-buyit-dark text-white border-buyit-dark shadow-md ring-2 ring-buyit-purple/30"
                  : "bg-white text-zinc-800 border-zinc-200/80 hover:bg-zinc-50 hover:border-zinc-300"
              }`}
            >
              {category.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="w-7 h-7 rounded-xl object-cover shadow-xs border border-zinc-100"
                />
              )}

              <span>{category.name}</span>

              {/* Badge de Descuento Dinámico (ej: HASTA 50% OFF) */}
              {category.discountBadge && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-2.5 h-2.5" />
                  {category.discountBadge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
