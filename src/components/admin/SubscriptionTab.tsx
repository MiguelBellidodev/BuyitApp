"use client";

import React, { useState } from "react";
import { StoreType, SubscriptionPlanType, PLAN_LIMITS } from "@/types";
import { createPlanCheckoutAction, activateStorePlanAction } from "@/actions/subscription.actions";
import {
  CreditCard,
  Check,
  X,
  Sparkles,
  ShieldAlert,
  Calendar,
  Crown,
  Loader2,
  ExternalLink,
  Clock,
  Building,
  Copy,
  MessageSquare,
  HelpCircle,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface SubscriptionTabProps {
  store: StoreType;
  onStoreUpdated?: (updatedStore: StoreType) => void;
}

export const SubscriptionTab: React.FC<SubscriptionTabProps> = ({
  store,
  onStoreUpdated,
}) => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copiedAlias, setCopiedAlias] = useState(false);
  const [copiedCbu, setCopiedCbu] = useState(false);

  const currentPlan = store.plan || "PRINCIPIANTE";
  const status = store.planStatus || "TRIAL";

  const saasAdminPhone = "5491138495021";
  const saasAlias = "BUYIT.OFICIAL.MP";
  const saasCbu = "0000003100084729183720";
  const saasHolder = "buyit S.A.S / Miguel Bellido";

  const copyToClipboard = (text: string, type: "alias" | "cbu") => {
    navigator.clipboard.writeText(text);
    if (type === "alias") {
      setCopiedAlias(true);
      setTimeout(() => setCopiedAlias(false), 3000);
    } else {
      setCopiedCbu(true);
      setTimeout(() => setCopiedCbu(false), 3000);
    }
  };

  const handleUpgrade = async (plan: SubscriptionPlanType) => {
    setLoadingPlan(plan);
    setMsg(null);

    const res = await createPlanCheckoutAction(
      store.id,
      store.slug,
      plan,
      "usuario@tienda.com",
      store.name
    );

    if (res.success && res.initPoint) {
      // Redirigir a Mercado Pago Checkout Pro
      window.location.href = res.initPoint;
    } else {
      // Fallback demo: activación directa
      const activateRes = await activateStorePlanAction(store.id, plan, 30);
      setLoadingPlan(null);
      if (activateRes.success) {
        setMsg({
          type: "success",
          text: `¡Plan ${plan} activado con éxito por 30 días!`,
        });
        if (onStoreUpdated) {
          onStoreUpdated({
            ...store,
            plan,
            planStatus: "ACTIVE",
            hideWatermark: plan === "ESPECIALISTA" || plan === "PRO",
          });
        }
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Estado Actual del Plan */}
      <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Tu Plan Actual
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                currentPlan === "PRO"
                  ? "bg-buyit-magenta/10 text-buyit-magenta border border-buyit-magenta/20"
                  : currentPlan === "ESPECIALISTA"
                  ? "bg-buyit-purple/10 text-buyit-purple border border-buyit-purple/20"
                  : "bg-zinc-100 text-zinc-800"
              }`}
            >
              Plan {currentPlan}
            </span>

            {status === "TRIAL" && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                Prueba 15 Días
              </span>
            )}
            {status === "ACTIVE" && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold">
                Suscripción Activa
              </span>
            )}
            {status === "EXPIRED" && (
              <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-bold">
                Vencido
              </span>
            )}
          </div>

          <h3 className="text-2xl font-black text-zinc-900">
            {PLAN_LIMITS[currentPlan]?.name || currentPlan} — {formatCurrency(PLAN_LIMITS[currentPlan]?.price || 19000)}/mes
          </h3>

          <p className="text-xs text-zinc-500 max-w-xl">
            {status === "TRIAL"
              ? "Te encuentras dentro de tu período de prueba de 15 días. Al finalizar, tu tienda pasará al plan básico a menos que actives tu suscripción con Mercado Pago."
              : status === "ACTIVE"
              ? "Tu suscripción se encuentra al día. Tienes acceso completo a todas las características contratadas."
              : "Tu plan se encuentra vencido. Selecciona un plan a continuación para reactivar tus beneficios sin interrupciones."}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 text-xs space-y-1.5 shrink-0 w-full md:w-auto">
          <div className="flex items-center gap-2 text-zinc-700 font-bold">
            <Clock className="w-4 h-4 text-buyit-purple" />
            <span>Vencimiento del Ciclo</span>
          </div>
          <p className="text-zinc-500 font-medium">
            30 de Noviembre de 2026
          </p>
          <p className="text-[10px] text-zinc-400">
            Cobro seguro mediante Mercado Pago
          </p>
        </div>
      </div>

      {msg && (
        <div
          className={`p-4 rounded-2xl text-xs font-bold ${
            msg.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Selector de Planes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* PRINCIPIANTE */}
        <div
          className={`rounded-3xl p-6 bg-white border-2 flex flex-col justify-between transition-all ${
            currentPlan === "PRINCIPIANTE"
              ? "border-buyit-purple ring-2 ring-buyit-purple/20 shadow-lg"
              : "border-zinc-200/80 shadow-xs"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-500">
                Principiante
              </span>
              {currentPlan === "PRINCIPIANTE" && (
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-800 text-[10px] font-black">
                  PLAN ACTUAL
                </span>
              )}
            </div>

            <div className="text-3xl font-black text-zinc-900">
              $19.000 <span className="text-xs font-normal text-zinc-400">/mes</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1 pb-4 border-b border-zinc-100">
              Profesionalizá tus ventas por WhatsApp con un sistema ordenado.
            </p>

            <ul className="py-4 space-y-2.5 text-xs text-zinc-600">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Hasta <strong>50 productos</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Cobro Mercado Pago automático</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Envíos por zonas y barrios</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>1 cupón de descuento activo</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Tablero Kanban de pedidos</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <X className="w-4 h-4 shrink-0" />
                <span>Sin dominio personalizado</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <X className="w-4 h-4 shrink-0" />
                <span>Incluye marca de agua</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <X className="w-4 h-4 shrink-0" />
                <span>Sin analíticas avanzadas</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <X className="w-4 h-4 shrink-0" />
                <span>Sin banner publicitario hero</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={currentPlan === "PRINCIPIANTE" || loadingPlan !== null}
            onClick={() => handleUpgrade("PRINCIPIANTE")}
            className="w-full mt-4 py-3 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold transition disabled:opacity-50"
          >
            {currentPlan === "PRINCIPIANTE" ? "Plan en Uso" : "Bajar a Principiante"}
          </button>
        </div>

        {/* ESPECIALISTA */}
        <div
          className={`rounded-3xl p-6 bg-white border-2 flex flex-col justify-between transition-all ${
            currentPlan === "ESPECIALISTA"
              ? "border-buyit-purple ring-2 ring-buyit-purple/20 shadow-lg"
              : "border-zinc-200/80 shadow-xs hover:border-zinc-300"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-buyit-purple">
                Especialista
              </span>
              {currentPlan === "ESPECIALISTA" ? (
                <span className="px-2.5 py-0.5 rounded-full bg-buyit-purple/10 text-buyit-purple text-[10px] font-black">
                  PLAN ACTUAL
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-buyit-purple/10 text-buyit-purple text-[10px] font-bold">
                  Recomendado
                </span>
              )}
            </div>

            <div className="text-3xl font-black text-zinc-900">
              $25.500 <span className="text-xs font-normal text-zinc-400">/mes</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1 pb-4 border-b border-zinc-100">
              Optimizá y escalá tu operación con datos estratégicos.
            </p>

            <ul className="py-4 space-y-2.5 text-xs text-zinc-700">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Hasta <strong>250 productos</strong></span>
              </li>
              <li className="flex items-center gap-2 font-bold text-emerald-700">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Sin marca de agua de buyit</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Hasta 10 cupones activos</span>
              </li>
              <li className="flex items-center gap-2 font-bold text-buyit-purple">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Banner publicitario hero en portada</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Dominio personalizado (.com / .ar)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Métricas y analíticas avanzadas</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-purple shrink-0" />
                <span>Soporte Estándar por WhatsApp</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={loadingPlan !== null}
            onClick={() => handleUpgrade("ESPECIALISTA")}
            className="w-full mt-4 py-3 rounded-2xl bg-buyit-purple hover:bg-buyit-indigo text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-md active:scale-95 disabled:opacity-50"
          >
            {loadingPlan === "ESPECIALISTA" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CreditCard className="w-4 h-4" />
            )}
            <span>
              {currentPlan === "ESPECIALISTA"
                ? "Renovar con Mercado Pago"
                : "Mejorar a Especialista"}
            </span>
          </button>
        </div>

        {/* PRO */}
        <div
          className={`rounded-3xl p-6 bg-gradient-to-b from-white to-buyit-magenta/5 border-2 flex flex-col justify-between transition-all relative overflow-hidden ${
            currentPlan === "PRO"
              ? "border-buyit-magenta ring-2 ring-buyit-magenta/30 shadow-xl"
              : "border-buyit-magenta/30 hover:border-buyit-magenta shadow-md"
          }`}
        >
          <div className="absolute top-0 right-0 bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-wider">
            ★ EL MÁS ELEGIDO
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-buyit-magenta flex items-center gap-1">
                <Crown className="w-4 h-4" />
                PRO ★
              </span>
              {currentPlan === "PRO" && (
                <span className="px-2.5 py-0.5 rounded-full bg-buyit-magenta text-white text-[10px] font-black">
                  PLAN ACTUAL
                </span>
              )}
            </div>

            <div className="text-3xl font-black text-zinc-900">
              $35.000 <span className="text-xs font-normal text-zinc-400">/mes</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1 pb-4 border-b border-zinc-100">
              Herramientas enterprise para liderar tu sector de ventas.
            </p>

            <ul className="py-4 space-y-2.5 text-xs text-zinc-800">
              <li className="flex items-center gap-2 font-bold">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Productos ILIMITADOS</span>
              </li>
              <li className="flex items-center gap-2 font-bold text-emerald-700">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Sin marca de agua de buyit</span>
              </li>
              <li className="flex items-center gap-2 font-bold">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Cupones ilimitados</span>
              </li>
              <li className="flex items-center gap-2 font-bold text-buyit-magenta">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Banner publicitario hero en portada</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Dominio web personalizado</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Métricas y analíticas avanzadas</span>
              </li>
              <li className="flex items-center gap-2 font-bold text-buyit-indigo">
                <Check className="w-4 h-4 text-buyit-magenta shrink-0" />
                <span>Soporte VIP Prioritario 24/7</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={loadingPlan !== null}
            onClick={() => handleUpgrade("PRO")}
            className="w-full mt-4 py-3 rounded-2xl bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loadingPlan === "PRO" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CreditCard className="w-4 h-4" />
            )}
            <span>
              {currentPlan === "PRO"
                ? "Renovar con Mercado Pago"
                : "Subir a PRO ★"}
            </span>
          </button>
        </div>
      </div>

      {/* Canales Oficiales de Pago para Suscripciones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Opción 1: Mercado Pago Online */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-black">
              MP
            </div>
            <div>
              <h4 className="font-black text-sm text-zinc-900">
                Opción 1: Mercado Pago Checkout Pro (Instantáneo)
              </h4>
              <p className="text-xs text-zinc-500">
                Abono con tarjeta de crédito, débito o saldo en cuenta.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 text-xs text-zinc-600 space-y-2 border border-zinc-100">
            <p className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Acreditación y activación automática e inmediata.</span>
            </p>
            <p className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Seguridad de nivel bancario respaldada por Mercado Pago.</span>
            </p>
            <p className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Factura y comprobante digital directo a tu correo.</span>
            </p>
          </div>

          <button
            onClick={() => handleUpgrade(currentPlan === "PRINCIPIANTE" ? "ESPECIALISTA" : currentPlan)}
            disabled={loadingPlan !== null}
            className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs active:scale-95"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pagar Plan Actual ({formatCurrency(PLAN_LIMITS[currentPlan]?.price || 19000)}) con Mercado Pago</span>
          </button>
        </div>

        {/* Opción 2: Transferencia Bancaria Directa */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-black text-sm text-zinc-900">
                Opción 2: Transferencia Bancaria Directa
              </h4>
              <p className="text-xs text-zinc-500">
                Transfiere a la cuenta oficial de buyit sin comisiones intermedias.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-2.5 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-400">Titular de Cuenta</span>
              <p className="font-bold text-zinc-800">{saasHolder}</p>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-zinc-200/60">
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400">Alias</span>
                <p className="font-mono font-black text-buyit-purple">{saasAlias}</p>
              </div>
              <button
                onClick={() => copyToClipboard(saasAlias, "alias")}
                className="px-2.5 py-1 rounded-lg bg-zinc-200 hover:bg-zinc-300 text-zinc-700 font-bold text-[11px] flex items-center gap-1 transition"
              >
                {copiedAlias ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedAlias ? "Copiado" : "Copiar"}</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-zinc-200/60">
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400">CBU / CVU</span>
                <p className="font-mono text-zinc-700 text-[11px]">{saasCbu}</p>
              </div>
              <button
                onClick={() => copyToClipboard(saasCbu, "cbu")}
                className="px-2.5 py-1 rounded-lg bg-zinc-200 hover:bg-zinc-300 text-zinc-700 font-bold text-[11px] flex items-center gap-1 transition"
              >
                {copiedCbu ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedCbu ? "Copiado" : "Copiar"}</span>
              </button>
            </div>
          </div>

          <a
            href={`https://wa.me/${saasAdminPhone}?text=${encodeURIComponent(
              `Hola Miguel! Acabo de transferir ${formatCurrency(
                PLAN_LIMITS[currentPlan]?.price || 19000
              )} para abonar la suscripción mensual del Plan ${currentPlan} de mi tienda "${store.name}". Adjunto el comprobante bancario para su activación.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Enviar Comprobante por WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Nota de Plataforma para el Administrador */}
      <div className="p-4 sm:p-5 rounded-3xl bg-buyit-dark text-white border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 text-buyit-coral flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">
              ¿Eres el Administrador del SaaS (Miguel Bellido)?
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Tus clientes pueden abonar por Mercado Pago (ingresa tu <code className="text-buyit-coral font-mono">MP_ACCESS_TOKEN</code> en Vercel) o transferirte directo al CBU/Alias y activas su ciclo en 1 clic desde tu panel <strong className="text-white">/superadmin</strong>.
            </p>
          </div>
        </div>

        <a
          href="/superadmin"
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition shrink-0"
        >
          Ir a Panel Super Admin →
        </a>
      </div>

      {/* Tabla Comparativa Oficial de Planes */}
      <div className="bg-[#0D0B1C] rounded-3xl p-6 sm:p-8 text-white border border-white/10 shadow-2xl space-y-4">
        <div>
          <h3 className="text-lg font-black text-white">
            Comparativa Completa de Características
          </h3>
          <p className="text-xs text-zinc-400">
            Conoce con exactitud qué incluye cada nivel de suscripción.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400 font-bold text-xs uppercase">
                <th className="py-3 px-3">Funcionalidad</th>
                <th className="py-3 px-3 text-center">Principiante</th>
                <th className="py-3 px-3 text-center">Especialista</th>
                <th className="py-3 px-3 text-center text-buyit-coral font-black">PRO ★</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-300">
              <tr>
                <td className="py-3.5 px-3 font-medium">Productos en catálogo</td>
                <td className="py-3.5 px-3 text-center">Hasta 50 productos</td>
                <td className="py-3.5 px-3 text-center">Hasta 250 productos</td>
                <td className="py-3.5 px-3 text-center font-bold text-white">Ilimitados</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Enlaces de cobro Mercado Pago</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Cálculo de envío por zonas / barrios</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Motor de Cupones de descuento</td>
                <td className="py-3.5 px-3 text-center">1 cupón activo</td>
                <td className="py-3.5 px-3 text-center">Hasta 10 cupones</td>
                <td className="py-3.5 px-3 text-center font-bold text-white">Cupones Ilimitados</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Tablero Kanban de pedidos</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Dominio web personalizado (.com / .ar)</td>
                <td className="py-3.5 px-3 text-center text-zinc-500">—</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Sin marca de agua de la plataforma</td>
                <td className="py-3.5 px-3 text-center text-zinc-500">—</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Métricas y analíticas avanzadas</td>
                <td className="py-3.5 px-3 text-center text-zinc-500">—</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Banner publicitario hero en portada</td>
                <td className="py-3.5 px-3 text-center text-zinc-500">—</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
                <td className="py-3.5 px-3 text-center text-emerald-400 font-bold">✓</td>
              </tr>
              <tr>
                <td className="py-3.5 px-3 font-medium">Soporte prioritario por WhatsApp 24/7</td>
                <td className="py-3.5 px-3 text-center text-zinc-500">—</td>
                <td className="py-3.5 px-3 text-center">Soporte Estándar</td>
                <td className="py-3.5 px-3 text-center font-bold text-buyit-coral">Soporte VIP Prioritario</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
