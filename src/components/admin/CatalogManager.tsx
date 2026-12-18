"use client";

import React, { useState, useRef } from "react";
import { Plus, Edit2, Trash2, Check, X, Image as ImageIcon, Sparkles, AlertCircle, Lock, UploadCloud } from "lucide-react";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mock-data";
import { ProductType, CategoryType, SubscriptionPlanType, PLAN_LIMITS } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface CatalogManagerProps {
  plan?: SubscriptionPlanType;
  onUpgradeClick?: () => void;
}

export const CatalogManager: React.FC<CatalogManagerProps> = ({
  plan = "PRINCIPIANTE",
  onUpgradeClick,
}) => {
  // Las tiendas nuevas arrancan completamente limpias en 0 productos reales
  const [products, setProducts] = useState<ProductType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>(MOCK_CATEGORIES);
  const [editingProduct, setEditingProduct] = useState<ProductType | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [limitWarning, setLimitWarning] = useState<string | null>(null);

  const planLimit = PLAN_LIMITS[plan] || PLAN_LIMITS.PRINCIPIANTE;
  const maxProducts = planLimit.maxProducts;
  const isLimitReached = !editingProduct && products.length >= maxProducts;

  // Formulario nuevo producto
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [compareAtPrice, setCompareAtPrice] = useState("");
  const [stock, setStock] = useState("10");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [imageUrl, setImageUrl] = useState("");
  const imageFileRef = useRef<HTMLInputElement>(null);

  const handleProductImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("La imagen no debe superar los 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name,
                price: parseFloat(price),
                compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
                stock: parseInt(stock) || 0,
                categoryId,
                images: imageUrl ? [imageUrl, ...p.images.slice(1)] : p.images,
              }
            : p
        )
      );
      setEditingProduct(null);
    } else {
      const newProd: ProductType = {
        id: `prod-${Date.now()}`,
        storeId: "store-urban-style-01",
        categoryId,
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        price: parseFloat(price),
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
        stock: parseInt(stock) || 0,
        images: [imageUrl || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800"],
        featured: true,
        active: true,
      };
      setProducts([newProd, ...products]);
      setIsCreating(false);
    }

    // Reset fields
    setName("");
    setPrice("");
    setCompareAtPrice("");
    setStock("10");
    setImageUrl("");
  };

  const startEdit = (p: ProductType) => {
    setEditingProduct(p);
    setName(p.name);
    setPrice(p.price.toString());
    setCompareAtPrice(p.compareAtPrice ? p.compareAtPrice.toString() : "");
    setStock(p.stock.toString());
    setCategoryId(p.categoryId);
    setImageUrl(p.images[0] || "");
    setIsCreating(true);
  };

  const deleteProduct = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este producto del catálogo?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-zinc-900">Gestión de Catálogo</h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                products.length >= maxProducts
                  ? "bg-amber-100 text-amber-800 border border-amber-200"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              {products.length} / {maxProducts === Infinity ? "Ilimitados" : `${maxProducts} productos`}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            Control de productos, variantes, stock y precios promocionales tachados.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {products.length >= maxProducts && plan !== "PRO" && (
            <button
              onClick={onUpgradeClick}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-xs font-bold shadow-sm hover:opacity-90 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aumentar Límite</span>
            </button>
          )}

          <button
            onClick={() => {
              if (!isCreating && products.length >= maxProducts) {
                setLimitWarning(
                  `Has alcanzado el límite de ${maxProducts} productos de tu plan ${plan}. Actualiza tu plan para seguir publicando.`
                );
                return;
              }
              setLimitWarning(null);
              setEditingProduct(null);
              setName("");
              setPrice("");
              setCompareAtPrice("");
              setStock("10");
              setImageUrl("");
              setIsCreating(!isCreating);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-buyit-dark text-white text-xs font-bold hover:bg-zinc-800 transition shadow-sm"
          >
            <Plus className="w-4 h-4 text-buyit-coral" />
            <span>{isCreating ? "Cerrar Formulario" : "Nuevo Producto"}</span>
          </button>
        </div>
      </div>

      {limitWarning && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{limitWarning}</span>
          </div>
          <button
            onClick={onUpgradeClick}
            className="px-3 py-1.5 rounded-xl bg-amber-600 text-white font-bold hover:bg-amber-700 transition shrink-0"
          >
            Mejorar Plan
          </button>
        </div>
      )}

      {/* Modal / Formulario de Creación / Edición */}
      {isCreating && (
        <form
          onSubmit={handleSaveProduct}
          className="p-5 rounded-3xl bg-zinc-50 border border-zinc-200 shadow-inner space-y-4 animate-slide-down"
        >
          <h3 className="font-bold text-sm text-zinc-900">
            {editingProduct ? "Editar Producto" : "Agregar Nuevo Producto al Catálogo"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Nombre del Producto *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Remera Oversize Vintage"
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Categoría *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.discountBadge ? `(${c.discountBadge})` : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Precio de Venta ($ ARS) *
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Ej: 18500"
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Precio Anterior Tachado (Opcional)
              </label>
              <input
                type="number"
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                placeholder="Ej: 32000"
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Stock Disponible *
              </label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="Ej: 15"
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Foto del Producto
              </label>
              <input
                type="file"
                ref={imageFileRef}
                accept="image/*"
                onChange={handleProductImageFile}
                className="hidden"
              />
              <div className="flex gap-2 items-center">
                <button
                  type="button"
                  onClick={() => imageFileRef.current?.click()}
                  className="px-3 py-2 rounded-xl bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-700 text-xs font-bold transition shrink-0 flex items-center gap-1.5 shadow-xs"
                >
                  <UploadCloud className="w-4 h-4 text-buyit-purple" />
                  <span>Subir Foto</span>
                </button>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="O pegar URL de imagen"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs focus:outline-none focus:border-buyit-indigo"
                />
              </div>
              {imageUrl && (
                <div className="mt-2 flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-10 h-10 rounded-lg object-cover border border-zinc-200"
                  />
                  <span className="text-[11px] text-zinc-500 font-medium">Foto cargada correctamente</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 rounded-xl bg-zinc-200 text-zinc-700 text-xs font-bold hover:bg-zinc-300"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
            >
              Guardar Producto
            </button>
          </div>
        </form>
      )}

      {/* Tabla de Productos o Estado Vacío */}
      {products.length === 0 ? (
        <div className="bg-white rounded-3xl border border-zinc-200/80 p-8 sm:p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-zinc-100 flex items-center justify-center mx-auto text-zinc-400">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-black text-zinc-900">
              Catálogo Vacío (0 Productos)
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Tu tienda está lista y comienza completamente en 0 para que cargues tus productos reales con fotos, talles, precios y stock.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setEditingProduct(null);
                setName("");
                setPrice("");
                setCompareAtPrice("");
                setStock("10");
                setImageUrl("");
                setIsCreating(true);
              }}
              className="px-6 py-3 rounded-2xl bg-buyit-dark hover:bg-black text-white text-xs font-bold transition shadow-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-buyit-coral" />
              <span>Publicar Mi Primer Producto</span>
            </button>

            <button
              onClick={() => setProducts(MOCK_PRODUCTS)}
              className="px-4 py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold transition"
              title="Para probar la tienda con artículos de muestra"
            >
              Cargar 4 productos de ejemplo
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-zinc-200/80 overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 border-b border-zinc-100 text-zinc-500 uppercase tracking-wider font-semibold">
              <tr>
                <th className="p-4">Producto</th>
                <th className="p-4">Precio</th>
                <th className="p-4">Precio Tachado</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-50/50 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.images[0]}
                        alt=""
                        className="w-10 h-10 rounded-xl object-cover bg-zinc-100"
                      />
                      <div>
                        <p className="font-bold text-zinc-900 text-sm">{p.name}</p>
                        <p className="text-zinc-400 text-[11px]">
                          {categories.find((c) => c.id === p.categoryId)?.name || "General"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-black text-zinc-900 text-sm">
                    ${formatCurrency(p.price)}
                  </td>
                  <td className="p-4 text-zinc-400 line-through">
                    {p.compareAtPrice ? `$${formatCurrency(p.compareAtPrice)}` : "-"}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                        p.stock <= 0
                          ? "bg-red-100 text-red-700"
                          : p.stock <= 5
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {p.stock <= 0 ? "Agotado" : `${p.stock} unidades`}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => startEdit(p)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-buyit-purple hover:bg-zinc-100"
                        title="Editar"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-500 hover:bg-red-50"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
