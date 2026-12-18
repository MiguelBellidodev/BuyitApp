"use client";

import React, { useState } from "react";
import { Plus, Ticket, Trash2, Calendar, Sparkles, AlertCircle } from "lucide-react";
import { MOCK_COUPONS } from "@/lib/mock-data";
import { CouponType, SubscriptionPlanType, PLAN_LIMITS } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface CouponManagerProps {
  plan?: SubscriptionPlanType;
  onUpgradeClick?: () => void;
}

export const CouponManager: React.FC<CouponManagerProps> = ({
  plan = "PRINCIPIANTE",
  onUpgradeClick,
}) => {
  // Las tiendas nuevas arrancan en 0 cupones
  const [coupons, setCoupons] = useState<CouponType[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [limitWarning, setLimitWarning] = useState<string | null>(null);

  const planLimit = PLAN_LIMITS[plan] || PLAN_LIMITS.PRINCIPIANTE;
  const maxCoupons = planLimit.maxCoupons;
  const isLimitReached = coupons.length >= maxCoupons;

  // Form states
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"PERCENTAGE" | "FIXED">("PERCENTAGE");
  const [discountValue, setDiscountValue] = useState("");
  const [minPurchase, setMinPurchase] = useState("0");
  const [usageLimit, setUsageLimit] = useState("");

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !discountValue) return;

    const newCoupon: CouponType = {
      id: `coup-${Date.now()}`,
      storeId: "store-urban-style-01",
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: parseFloat(discountValue),
      minPurchase: parseFloat(minPurchase) || 0,
      validUntil: new Date("2027-12-31"),
      isActive: true,
    };

    setCoupons([newCoupon, ...coupons]);
    setCode("");
    setDiscountValue("");
    setMinPurchase("0");
    setIsCreating(false);
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-zinc-900">Gestión de Cupones</h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                coupons.length >= maxCoupons
                  ? "bg-amber-100 text-amber-800 border border-amber-200"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              {coupons.length} / {maxCoupons === Infinity ? "Ilimitados" : `${maxCoupons} activo${maxCoupons > 1 ? "s" : ""}`}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            Crea códigos promocionales para fidelizar a tus clientes en campañas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {coupons.length >= maxCoupons && plan !== "PRO" && (
            <button
              onClick={onUpgradeClick}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-xs font-bold shadow-sm hover:opacity-90 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aumentar Cupones</span>
            </button>
          )}

          <button
            onClick={() => {
              if (!isCreating && coupons.length >= maxCoupons) {
                setLimitWarning(
                  `Has alcanzado el límite de ${maxCoupons} cupón${maxCoupons > 1 ? "es" : ""} de tu plan ${plan}. Mejora a Especialista (hasta 10) o PRO (Ilimitados) para crear más.`
                );
                return;
              }
              setLimitWarning(null);
              setIsCreating(!isCreating);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-buyit-dark text-white text-xs font-bold hover:bg-zinc-800 transition shadow-sm"
          >
            <Plus className="w-4 h-4 text-buyit-coral" />
            <span>{isCreating ? "Cerrar" : "Crear Cupón"}</span>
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

      {isCreating && (
        <form
          onSubmit={handleCreateCoupon}
          className="p-5 rounded-3xl bg-zinc-50 border border-zinc-200 shadow-inner space-y-4 animate-slide-down"
        >
          <h3 className="font-bold text-sm text-zinc-900">Crear Código Promocional</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Código del Cupón *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Ej: CYBERBUYIT"
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm font-bold uppercase focus:outline-none focus:border-buyit-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Tipo de Descuento
              </label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              >
                <option value="PERCENTAGE">Porcentaje (%)</option>
                <option value="FIXED">Monto Fijo ($ ARS)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Valor del Descuento *
              </label>
              <input
                type="number"
                required
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                placeholder={discountType === "PERCENTAGE" ? "Ej: 15 (para 15%)" : "Ej: 3000"}
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                Compra Mínima ($ ARS)
              </label>
              <input
                type="number"
                value={minPurchase}
                onChange={(e) => setMinPurchase(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-sm focus:outline-none focus:border-buyit-indigo"
              />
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
              Guardar Cupón
            </button>
          </div>
        </form>
      )}

      {/* Grid de Cupones */}
      {coupons.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-zinc-200/80 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-zinc-100 text-zinc-400 flex items-center justify-center mx-auto">
            <Ticket className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-black text-zinc-800">
            Aún no has creado cupones de descuento
          </h4>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            Crea promociones exclusivas para incentivar a tus clientes por WhatsApp o fechas especiales.
          </p>
          <button
            onClick={() => setIsCreating(true)}
            className="px-4 py-2 rounded-xl bg-buyit-purple hover:bg-buyit-indigo text-white text-xs font-bold transition"
          >
            Crear Mi Primer Cupón
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {coupons.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-3xl bg-white border border-zinc-200 shadow-sm space-y-3 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-buyit-magenta" />
                  <span className="font-mono font-black text-sm tracking-wide text-zinc-900">
                    {c.code}
                  </span>
                </div>
                <button
                  onClick={() => deleteCoupon(c.id)}
                  className="text-zinc-400 hover:text-red-500 p-1"
                  title="Eliminar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-zinc-50 p-2.5 rounded-2xl text-xs space-y-1">
                <p className="font-bold text-zinc-800">
                  Descuento:{" "}
                  <span className="text-buyit-purple font-black">
                    {c.discountType === "PERCENTAGE"
                      ? `${c.discountValue}%`
                      : `$${formatCurrency(c.discountValue)}`}
                  </span>
                </p>
                <p className="text-zinc-500 text-[11px]">
                  Compra mínima: ${formatCurrency(c.minPurchase)}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Vence: Dic 2027
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                  Activo
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
