"use client";

import React, { useState, useMemo, useEffect } from "react";
import { getStoreBySlug, StoreFullData } from "@/actions/store.actions";
import { AnnouncementBar } from "@/components/storefront/AnnouncementBar";
import { StoreHeader } from "@/components/storefront/StoreHeader";
import { StoreHeroBanner } from "@/components/storefront/StoreHeroBanner";
import { CategoryGrid } from "@/components/storefront/CategoryGrid";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductDetailModal } from "@/components/storefront/ProductDetailModal";
import { FloatingCartBar } from "@/components/storefront/FloatingCartBar";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { ProductType } from "@/types";
import { useCartStore } from "@/lib/cart-store";
import { Loader2, Sparkles, AlertCircle } from "lucide-react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";

export default function StorefrontPage({
  params,
}: {
  params: { storeSlug: string };
}) {
  const storeSlug = params.storeSlug || "urban-style";
  const [data, setData] = useState<StoreFullData | null>(null);
  const [loading, setLoading] = useState(true);

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  // Modal de Detalle
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);

  const { addItem } = useCartStore();

  useEffect(() => {
    async function loadStore() {
      setLoading(true);
      const res = await getStoreBySlug(storeSlug);
      setData(res);
      setLoading(false);
    }
    loadStore();
  }, [storeSlug]);

  // Filtrado reactivo con Debounce
  const filteredProducts = useMemo(() => {
    if (!data?.products) return [];

    return data.products.filter((product) => {
      const matchesCategory = selectedCategoryId
        ? product.categoryId === selectedCategoryId
        : true;

      const cleanSearch = searchTerm.toLowerCase().trim();
      const matchesSearch = cleanSearch
        ? product.name.toLowerCase().includes(cleanSearch) ||
          product.description?.toLowerCase().includes(cleanSearch) ||
          product.variants?.some((v) => v.value.toLowerCase().includes(cleanSearch))
        : true;

      return matchesCategory && matchesSearch;
    });
  }, [data?.products, selectedCategoryId, searchTerm]);

  // Agregar rápido si no tiene variantes complejas
  const handleQuickAdd = (product: ProductType) => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      quantity: 1,
      selectedVariants: {},
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-buyit-light flex flex-col items-center justify-center p-4">
        <BuyitLogo variant="icon" size="xl" className="animate-bounce" />
        <p className="mt-4 text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-buyit-purple" />
          Cargando catálogo inteligente...
        </p>
      </div>
    );
  }

  if (!data?.store) {
    return (
      <div className="min-h-screen bg-buyit-light flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-12 h-12 text-zinc-400 mb-3" />
        <h1 className="text-xl font-black text-zinc-900">Tienda no encontrada</h1>
        <p className="text-xs text-zinc-500 mt-1">
          La tienda &quot;{storeSlug}&quot; no existe o se encuentra inactiva.
        </p>
      </div>
    );
  }

  const { store, categories } = data;

  return (
    <div className="min-h-screen bg-[#FAFAFC] pb-24 text-zinc-900">
      {/* Banner Superior Deslizable */}
      <AnnouncementBar
        announcement={store.announcement}
        active={store.announcementActive}
      />

      {/* Header Mobile-First con Búsqueda en Vivo */}
      <StoreHeader
        store={store}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {/* Banner Publicitario Hero (Exclusivo Especialista & PRO) */}
      <StoreHeroBanner store={store} />

      {/* Selector de Categorías con Badges Dinámicos */}
      <CategoryGrid
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
      />

      {/* Listado de Productos */}
      <main id="catalogo" className="max-w-5xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-zinc-900">
            {selectedCategoryId
              ? categories.find((c) => c.id === selectedCategoryId)?.name || "Productos"
              : "Catálogo Destacado"}
          </h2>
          <span className="text-xs font-medium text-zinc-400">
            {filteredProducts.length} productos disponibles
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-3xl border border-zinc-100 p-8 shadow-xs">
            <p className="font-bold text-zinc-700 text-sm">
              No se encontraron productos para tu búsqueda
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              Prueba buscando por otra palabra clave o selecciona otra categoría.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategoryId(null);
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetail={(prod) => setSelectedProduct(prod)}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal Ficha Detallada (Zoom, Variantes, Observaciones max 150) */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Carrito Flotante Inferior */}
      <FloatingCartBar />

      {/* Drawer Deslizable del Carrito */}
      <CartDrawer storeSlug={store.slug} />

      {/* Marca de agua de la plataforma (solo visible en plan Principiante, removida en Especialista y PRO) */}
      {!store.hideWatermark && (
        <footer className="mt-16 text-center py-6 text-xs text-zinc-400 border-t border-zinc-100">
          <div className="flex items-center justify-center gap-1.5 font-medium">
            <span>Potenciado por</span>
            <BuyitLogo variant="wordmark" size="sm" />
          </div>
        </footer>
      )}
    </div>
  );
}
