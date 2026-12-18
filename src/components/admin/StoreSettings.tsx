"use client";

import React, { useState, useRef } from "react";
import { StoreType, DeliveryZoneType, CategoryType, SubscriptionPlanType } from "@/types";
import { MOCK_STORE, MOCK_ZONES, MOCK_CATEGORIES } from "@/lib/mock-data";
import {
  Save,
  Check,
  Plus,
  Trash2,
  Copy,
  Share2,
  ExternalLink,
  Sparkles,
  Lock,
  Layers,
  Palette,
  Image as ImageIcon,
  Building,
  CreditCard,
  MapPin,
  UploadCloud,
  X,
  FileImage,
  AlertCircle,
  Flame,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const ACCENT_PRESETS = [
  { name: "Violeta Eléctrico", hex: "#6366F1" },
  { name: "Verde Esmeralda", hex: "#059669" },
  { name: "Rosa Carmesí", hex: "#E11D48" },
  { name: "Coral Sunset", hex: "#FF6F61" },
  { name: "Orquídea Magenta", hex: "#D946EF" },
  { name: "Azul Océano", hex: "#0284C7" },
  { name: "Negro Obsidiana", hex: "#18181B" },
];

export const StoreSettings: React.FC = () => {
  const [store, setStore] = useState<StoreType>(MOCK_STORE);
  const [zones, setZones] = useState<DeliveryZoneType[]>(MOCK_ZONES);
  const [categories, setCategories] = useState<CategoryType[]>(MOCK_CATEGORIES);
  const [saved, setSaved] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Nueva Zona
  const [newZoneName, setNewZoneName] = useState("");
  const [newZonePrice, setNewZonePrice] = useState("");

  // Nueva Categoría con Foto Descriptiva
  const [newCatName, setNewCatName] = useState("");
  const [newCatImage, setNewCatImage] = useState("");
  const [newCatBadge, setNewCatBadge] = useState("");

  // Subida de archivos desde dispositivo
  const logoInputRef = useRef<HTMLInputElement>(null);
  const catImageInputRef = useRef<HTMLInputElement>(null);
  const heroBannerInputRef = useRef<HTMLInputElement>(null);
  const [isDraggingLogo, setIsDraggingLogo] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const processImageFile = (file: File, onSuccess: (base64: string) => void) => {
    setUploadError(null);
    if (!file.type.startsWith("image/")) {
      setUploadError("Por favor selecciona un archivo de imagen válido (PNG, JPG, SVG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("La imagen no debe superar los 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onSuccess(result);
      }
    };
    reader.onerror = () => {
      setUploadError("Error al leer la imagen seleccionada.");
    };
    reader.readAsDataURL(file);
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file, (base64) => {
        setStore((prev) => ({ ...prev, logoUrl: base64 }));
      });
    }
  };

  const handleLogoDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingLogo(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file, (base64) => {
        setStore((prev) => ({ ...prev, logoUrl: base64 }));
      });
    }
  };

  const handleCatImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file, (base64) => {
        setNewCatImage(base64);
      });
    }
  };

  const handleHeroBannerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file, (base64) => {
        setStore((prev) => ({
          ...prev,
          heroBannerImage: base64,
          heroBannerActive: true,
        }));
      });
    }
  };

  const publicUrl = `https://buyit-xi.vercel.app/${store.slug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddZone = () => {
    if (!newZoneName.trim() || !newZonePrice) return;
    const newZone: DeliveryZoneType = {
      id: `zone-${Date.now()}`,
      storeId: store.id,
      name: newZoneName.trim(),
      price: parseFloat(newZonePrice),
      estimatedDelivery: "24 a 48 hs",
    };
    setZones([...zones, newZone]);
    setNewZoneName("");
    setNewZonePrice("");
  };

  const handleAddCategory = () => {
    if (!newCatName.trim()) return;
    const newCategory: CategoryType = {
      id: `cat-${Date.now()}`,
      storeId: store.id,
      name: newCatName.trim(),
      slug: newCatName.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
      imageUrl:
        newCatImage.trim() ||
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&fit=crop",
      discountBadge: newCatBadge.trim() || null,
      sortOrder: categories.length + 1,
    };
    setCategories([...categories, newCategory]);
    setNewCatName("");
    setNewCatImage("");
    setNewCatBadge("");
  };

  const handleRemoveCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const isPlanEligibleForWatermark =
    store.plan === "ESPECIALISTA" || store.plan === "PRO";
  const isEligibleForHeroBanner =
    store.plan === "ESPECIALISTA" || store.plan === "PRO";

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Barra de Acciones y Guardado */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-zinc-900">
            Personalización de tu Tienda
          </h2>
          <p className="text-xs text-zinc-500">
            Define tu color de marca, sube tu logo, administra categorías y comparte tu URL personalizada.
          </p>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition shadow-md active:scale-95"
        >
          {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{saved ? "¡Cambios Guardados!" : "Guardar Personalización"}</span>
        </button>
      </div>

      {/* Widget de URL Personalizada para Compartir */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-buyit-dark via-zinc-900 to-buyit-dark text-white border border-white/10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-buyit-coral">
            Tu Enlace Oficial de Ventas
          </span>
          <p className="text-base sm:text-lg font-mono font-bold text-white break-all">
            {publicUrl}
          </p>
          <p className="text-xs text-zinc-400">
            Pega este link en tu bio de Instagram, estados de WhatsApp o campañas.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition border border-white/15"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copiedLink ? "¡Copiado!" : "Copiar Enlace"}</span>
          </button>

          <a
            href={`https://wa.me/?text=¡Hola!%20Te%20comparto%20nuestro%20catálogo%20online%20para%20hacer%20tu%20pedido:%20${encodeURIComponent(
              publicUrl
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Compartir WhatsApp</span>
          </a>

          <a
            href={publicUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition border border-white/15"
            title="Abrir tienda en nueva pestaña"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Identidad Visual: Color de Marca & Logo */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
            <Palette className="w-5 h-5 text-buyit-purple" />
            <h3 className="font-bold text-sm text-zinc-900">
              Colores de Marca & Logotipo
            </h3>
          </div>

          {/* Color de Acento */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-2">
              Color de Acento de la Tienda (Botones y Destaques)
            </label>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => setStore({ ...store, accentColor: preset.hex })}
                  style={{ backgroundColor: preset.hex }}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${
                    store.accentColor.toLowerCase() === preset.hex.toLowerCase()
                      ? "scale-110 border-black shadow-md ring-2 ring-offset-2 ring-zinc-400"
                      : "border-white hover:scale-105"
                  }`}
                  title={preset.name}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="color"
                value={store.accentColor}
                onChange={(e) => setStore({ ...store, accentColor: e.target.value })}
                className="w-10 h-10 rounded-xl cursor-pointer border border-zinc-200 p-0.5"
              />
              <input
                type="text"
                value={store.accentColor}
                onChange={(e) => setStore({ ...store, accentColor: e.target.value })}
                className="w-32 px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-mono font-bold text-zinc-800"
              />
            </div>
          </div>

          {/* Subir Logo o Nombre de Tienda */}
          <div className="pt-2 border-t border-zinc-100 space-y-3">
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-2">
                Logotipo Oficial de la Tienda
              </label>

              {/* Input de archivo oculto */}
              <input
                type="file"
                ref={logoInputRef}
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleLogoFileChange}
                className="hidden"
              />

              {uploadError && (
                <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}

              {store.logoUrl ? (
                /* Estado: Logotipo cargado con opciones */
                <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-xs flex items-center justify-center p-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={store.logoUrl}
                        alt="Logotipo de la tienda"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-zinc-900">Logotipo Cargado</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase">
                          Activo
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Visible en la barra superior de tu catálogo público.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-700 text-xs font-bold transition shadow-xs flex items-center justify-center gap-1.5"
                    >
                      <UploadCloud className="w-3.5 h-3.5" />
                      <span>Cambiar Imagen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStore({ ...store, logoUrl: null })}
                      className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition flex items-center justify-center gap-1"
                      title="Quitar logo y usar nombre de tienda"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Quitar</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Estado: Sin logotipo (Dropzone interactivo) */
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingLogo(true);
                  }}
                  onDragLeave={() => setIsDraggingLogo(false)}
                  onDrop={handleLogoDrop}
                  onClick={() => logoInputRef.current?.click()}
                  className={`p-6 rounded-2xl border-2 border-dashed transition-all cursor-pointer text-center space-y-2.5 ${
                    isDraggingLogo
                      ? "border-buyit-purple bg-buyit-purple/10 scale-[1.01]"
                      : "border-zinc-300 hover:border-buyit-purple hover:bg-zinc-50/80 bg-zinc-50/40"
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-zinc-200 flex items-center justify-center mx-auto text-buyit-purple">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-800">
                      Haz clic para subir tu Logotipo o arrastra el archivo aquí
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      Soporta PNG transparente, SVG, WebP o JPG (máximo 5MB)
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-buyit-dark text-white text-xs font-bold hover:bg-zinc-900 transition shadow-xs pointer-events-none"
                  >
                    <FileImage className="w-3.5 h-3.5 text-buyit-coral" />
                    <span>Examinar Archivo</span>
                  </button>
                </div>
              )}

              {/* Opción alternativa para pegar URL directa */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowUrlInput(!showUrlInput)}
                  className="text-[11px] text-zinc-500 hover:text-buyit-purple font-medium underline"
                >
                  {showUrlInput ? "Ocultar opción de URL" : "¿Prefieres pegar un enlace web directo?"}
                </button>

                {showUrlInput && (
                  <div className="mt-2 space-y-1 animate-fade-in">
                    <input
                      type="url"
                      value={store.logoUrl || ""}
                      onChange={(e) => setStore({ ...store, logoUrl: e.target.value })}
                      placeholder="https://miservidor.com/logo.png"
                      className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-800 focus:outline-none focus:border-buyit-purple"
                    />
                    <p className="text-[10px] text-zinc-400">
                      Pega una URL pública directa de tu imagen alojada en la web.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Vista Previa del Header en Vivo */}
            <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center gap-3">
              <span className="text-[11px] font-bold text-zinc-400 uppercase shrink-0">
                Vista Previa Tienda:
              </span>
              {store.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={store.logoUrl}
                  alt="Logo preview"
                  className="w-10 h-10 rounded-2xl object-cover border border-zinc-200 shrink-0 bg-white"
                />
              ) : (
                <div
                  style={{ backgroundColor: store.accentColor || "#6366F1" }}
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-sm shrink-0"
                >
                  {store.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <span className="font-bold text-sm text-zinc-900 block truncate">
                  {store.name}
                </span>
                <span className="text-[10px] text-zinc-400">
                  {store.logoUrl ? "Logotipo activo" : "Mostrando inicial estilizada"}
                </span>
              </div>
            </div>
          </div>

          {/* Marca de Agua (Diferenciación por Plan) */}
          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-zinc-800">
                Ocultar marca de agua &quot;Potenciado por buyit&quot;
              </p>
              <p className="text-[11px] text-zinc-400">
                Disponible a partir del Plan Especialista.
              </p>
            </div>

            {isPlanEligibleForWatermark ? (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={store.hideWatermark}
                  onChange={(e) => setStore({ ...store, hideWatermark: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
              </label>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-400 text-[10px] font-bold">
                <Lock className="w-3 h-3" />
                <span>Plan Especialista</span>
              </span>
            )}
          </div>
        </div>

        {/* 2. Datos Generales & Canales de Contacto */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
            <MapPin className="w-5 h-5 text-buyit-coral" />
            <h3 className="font-bold text-sm text-zinc-900">
              Datos de Contacto & WhatsApp
            </h3>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              Nombre de la Tienda
            </label>
            <input
              type="text"
              value={store.name}
              onChange={(e) => setStore({ ...store, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-buyit-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              WhatsApp para Pedidos (con código de país)
            </label>
            <input
              type="text"
              value={store.phone}
              onChange={(e) => setStore({ ...store, phone: e.target.value })}
              placeholder="5491138495021"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-buyit-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              Usuario de Instagram (sin @)
            </label>
            <input
              type="text"
              value={store.instagram || ""}
              onChange={(e) => setStore({ ...store, instagram: e.target.value })}
              placeholder="urbanstyle.ar"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-buyit-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              Dirección del Local Físico (Para Retiro en Persona)
            </label>
            <input
              type="text"
              value={store.address || ""}
              onChange={(e) => setStore({ ...store, address: e.target.value })}
              placeholder="Humboldt 1980, Palermo"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-buyit-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              Horarios de Atención
            </label>
            <input
              type="text"
              value={store.schedule || ""}
              onChange={(e) => setStore({ ...store, schedule: e.target.value })}
              placeholder="Lunes a Sábados de 10:00 a 20:30 hs"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-buyit-purple"
            />
          </div>
        </div>
      </div>

      {/* 3. Banner Publicitario Hero en Portada (Exclusivo Especialista & PRO) */}
      <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-buyit-coral fill-buyit-coral" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-zinc-900">
                  Banner Publicitario Hero en Portada
                </h3>
                {isEligibleForHeroBanner ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider">
                    Desbloqueado (Plan {store.plan})
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Exclusivo Especialista & PRO
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-500 mt-0.5">
                Muestra una portada publicitaria impactante en la cabecera de tu catálogo web para destacar ofertas, temporadas o lanzamientos.
              </p>
            </div>
          </div>

          {isEligibleForHeroBanner && (
            <label className="flex items-center gap-2.5 cursor-pointer shrink-0 bg-zinc-50 px-3 py-1.5 rounded-2xl border border-zinc-200">
              <span className="text-xs font-bold text-zinc-700">
                {store.heroBannerActive !== false ? "Banner Activo" : "Banner Desactivado"}
              </span>
              <input
                type="checkbox"
                checked={store.heroBannerActive !== false}
                onChange={(e) =>
                  setStore({ ...store, heroBannerActive: e.target.checked })
                }
                className="w-4 h-4 rounded text-buyit-purple focus:ring-buyit-purple cursor-pointer"
              />
            </label>
          )}
        </div>

        {!isEligibleForHeroBanner ? (
          /* Estado Bloqueado para Principiante */
          <div className="p-6 rounded-2xl bg-gradient-to-r from-buyit-purple/5 via-buyit-magenta/5 to-white border border-buyit-purple/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-buyit-purple/10 text-buyit-purple flex items-center justify-center shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-black text-sm text-zinc-900">
                  Desbloquea el Banner Publicitario Hero en tu Tienda
                </h4>
                <p className="text-xs text-zinc-600 max-w-lg leading-relaxed">
                  Los planes <strong>Especialista ($25.500/mes)</strong> y <strong>PRO ($35.000/mes)</strong> te permiten colocar una portada publicitaria de alto impacto para promocionar ofertas, lanzamientos y fechas especiales con botón de compra directa.
                </p>
              </div>
            </div>

            <span className="px-4 py-2 rounded-xl bg-zinc-200 text-zinc-700 text-xs font-bold shrink-0">
              Disponible en Plan Especialista y PRO
            </span>
          </div>
        ) : (
          /* Configuración para Especialista & PRO */
          <div className="space-y-5">
            {/* Input de archivo oculto */}
            <input
              type="file"
              ref={heroBannerInputRef}
              accept="image/*"
              onChange={handleHeroBannerFileChange}
              className="hidden"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Imagen del Banner */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                  Foto de Fondo del Banner
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => heroBannerInputRef.current?.click()}
                    className="px-3.5 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
                  >
                    <UploadCloud className="w-4 h-4 text-buyit-purple" />
                    <span>Subir desde Dispositivo</span>
                  </button>
                  {store.heroBannerImage && (
                    <button
                      type="button"
                      onClick={() => setStore({ ...store, heroBannerImage: null })}
                      className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition"
                      title="Eliminar imagen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={store.heroBannerImage || ""}
                  onChange={(e) => setStore({ ...store, heroBannerImage: e.target.value })}
                  placeholder="O pega la URL de tu imagen publicitaria"
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-buyit-purple"
                />
              </div>

              {/* Badge y Botón */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Etiqueta / Badge
                  </label>
                  <input
                    type="text"
                    value={store.heroBannerBadge || ""}
                    onChange={(e) => setStore({ ...store, heroBannerBadge: e.target.value })}
                    placeholder="Ej: 🔥 HASTA 40% OFF"
                    className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-buyit-purple"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Texto del Botón CTA
                  </label>
                  <input
                    type="text"
                    value={store.heroBannerCtaText || ""}
                    onChange={(e) => setStore({ ...store, heroBannerCtaText: e.target.value })}
                    placeholder="Ej: Ver Ofertas Especiales"
                    className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none focus:border-buyit-purple"
                  />
                </div>
              </div>
            </div>

            {/* Título y Bajada */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                  Título de la Promoción *
                </label>
                <input
                  type="text"
                  value={store.heroBannerTitle || ""}
                  onChange={(e) => setStore({ ...store, heroBannerTitle: e.target.value })}
                  placeholder="Ej: Nueva Colección Streetwear 2026"
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-900 focus:outline-none focus:border-buyit-purple"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                  Bajada / Descripción
                </label>
                <input
                  type="text"
                  value={store.heroBannerSubtitle || ""}
                  onChange={(e) => setStore({ ...store, heroBannerSubtitle: e.target.value })}
                  placeholder="Ej: Hasta 3 cuotas sin interés y envíos gratis"
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 focus:outline-none focus:border-buyit-purple"
                />
              </div>
            </div>

            {/* Previsualización en Vivo */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                Previsualización en Vivo de tu Banner Hero
              </span>
              <div className="relative rounded-2xl overflow-hidden min-h-[160px] sm:min-h-[180px] p-5 sm:p-6 flex items-center border border-zinc-200">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${store.heroBannerImage || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80"}')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />
                <div className="relative z-10 space-y-1.5 text-white max-w-md">
                  {store.heroBannerBadge && (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-black uppercase tracking-wider">
                      {store.heroBannerBadge}
                    </span>
                  )}
                  <h4 className="text-lg sm:text-xl font-black text-white leading-tight">
                    {store.heroBannerTitle || "Título de tu Promoción"}
                  </h4>
                  <p className="text-xs text-zinc-200 line-clamp-2">
                    {store.heroBannerSubtitle || "Descripción de tu oferta o campaña"}
                  </p>
                  <div className="pt-1">
                    <span
                      className="inline-block px-3.5 py-1.5 rounded-xl text-[11px] font-bold text-white shadow-sm"
                      style={{ backgroundColor: store.accentColor || "#6366F1" }}
                    >
                      {store.heroBannerCtaText || "Ver Catálogo"} →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Categorías con Foto Descriptiva */}
      <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-buyit-purple" />
            <h3 className="font-bold text-sm text-zinc-900">
              Categorías de Productos (con Foto Descriptiva)
            </h3>
          </div>
          <span className="text-xs text-zinc-400">
            {categories.length} categorías configuradas
          </span>
        </div>

        {/* Formulario Agregar Categoría */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-4 bg-zinc-50 rounded-2xl border border-zinc-200/80">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Nombre de categoría (ej: Remeras & Tops)"
            className="px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs focus:outline-none focus:border-buyit-purple"
          />

          <div className="flex gap-1.5 items-center">
            {/* Input archivo de categoría oculto */}
            <input
              type="file"
              ref={catImageInputRef}
              accept="image/*"
              onChange={handleCatImageFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => catImageInputRef.current?.click()}
              className="px-2.5 py-2 rounded-xl bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-700 text-xs font-bold transition shrink-0 flex items-center gap-1 shadow-xs"
              title="Subir foto desde tu dispositivo"
            >
              <UploadCloud className="w-3.5 h-3.5 text-buyit-purple" />
              <span>Subir Foto</span>
            </button>
            <input
              type="text"
              value={newCatImage}
              onChange={(e) => setNewCatImage(e.target.value)}
              placeholder="O URL de imagen"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs focus:outline-none focus:border-buyit-purple"
            />
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCatBadge}
              onChange={(e) => setNewCatBadge(e.target.value)}
              placeholder="Badge opcional (ej: HASTA 50% OFF)"
              className="flex-1 px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs focus:outline-none focus:border-buyit-purple"
            />
            <button
              type="button"
              onClick={handleAddCategory}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold transition shrink-0"
            >
              Agregar
            </button>
          </div>
        </div>

        {/* Lista de Categorías */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((c) => (
            <div
              key={c.id}
              className="p-3 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                {c.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.imageUrl}
                    alt=""
                    className="w-10 h-10 rounded-xl object-cover shrink-0 bg-white"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-zinc-200 flex items-center justify-center text-zinc-400 shrink-0">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-bold text-xs text-zinc-900 truncate">{c.name}</p>
                  {c.discountBadge && (
                    <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-buyit-coral text-white uppercase">
                      {c.discountBadge}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveCategory(c.id)}
                className="text-zinc-400 hover:text-red-500 p-1 shrink-0"
                title="Eliminar categoría"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Datos Bancarios & Mercado Pago */}
      <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
          <Building className="w-5 h-5 text-buyit-coral" />
          <h3 className="font-bold text-sm text-zinc-900">
            Cobros por Transferencia Bancaria
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              Titular de la Cuenta
            </label>
            <input
              type="text"
              value={store.bankAccountName || ""}
              onChange={(e) => setStore({ ...store, bankAccountName: e.target.value })}
              placeholder="JUAN PEREZ S.A."
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              CBU o CVU
            </label>
            <input
              type="text"
              value={store.bankCbu || ""}
              onChange={(e) => setStore({ ...store, bankCbu: e.target.value })}
              placeholder="0000003100012345678901"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-mono focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
              Alias Bancario
            </label>
            <input
              type="text"
              value={store.bankAlias || ""}
              onChange={(e) => setStore({ ...store, bankAlias: e.target.value })}
              placeholder="MI.TIENDA.PAGOS"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold uppercase focus:outline-none"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
