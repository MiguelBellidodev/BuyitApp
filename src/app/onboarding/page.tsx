"use client";

import React, { useState, useEffect, Suspense } from "react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import { useRouter, useSearchParams } from "next/navigation";
import { completeOnboardingAction } from "@/actions/user.actions";
import { createPlanCheckoutAction } from "@/actions/subscription.actions";
import { SubscriptionPlanType } from "@/types";
import {
  User,
  Store,
  Phone,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Loader2,
  AlertCircle,
  CreditCard,
  Crown,
  ShieldCheck,
  Check,
} from "lucide-react";

function OnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Paso del wizard (1: Perfil personal -> 2: Tu Tienda Digital -> 3: Elige tu Plan)
  const [step, setStep] = useState(1);

  // Estados del Perfil (vacíos por defecto)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const qEmail = searchParams.get("email");
    const qName = searchParams.get("name");
    const qPlan = searchParams.get("plan")?.toUpperCase();
    if (qEmail) setEmail(qEmail);
    if (qName) setName(qName);
    if (qPlan === "ESPECIALISTA" || qPlan === "PRO" || qPlan === "PRINCIPIANTE") {
      setSelectedPlan(qPlan as SubscriptionPlanType);
    }
  }, [searchParams]);

  // Estados de la Tienda (vacíos por defecto)
  const [storeName, setStoreName] = useState("");
  const [storeSlug, setStoreSlug] = useState("");
  const [address, setAddress] = useState("");
  const [bankAccountName, setBankAccountName] = useState("");
  const [bankCbu, setBankCbu] = useState("");
  const [bankAlias, setBankAlias] = useState("");

  // Plan seleccionado
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlanType>("PRINCIPIANTE");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-generar slug a partir del nombre de la tienda
  const handleStoreNameChange = (val: string) => {
    setStoreName(val);
    const generated = val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setStoreSlug(generated);
  };

  const handleFinishOnboarding = async (planToActivate: SubscriptionPlanType) => {
    if (!name.trim() || !email.trim() || !phone.trim() || !storeName.trim() || !storeSlug.trim()) {
      setError("Por favor completa todos los campos obligatorios.");
      return;
    }

    setLoading(true);
    setError(null);

    const res = await completeOnboardingAction({
      email,
      name,
      phone,
      storeName,
      storeSlug,
      address,
      bankAccountName: bankAccountName || name,
      bankCbu,
      bankAlias,
      plan: planToActivate,
    });

    if (!res.success) {
      setLoading(false);
      setError(res.error || "Error al configurar tu perfil.");
      return;
    }

    // Si eligió plan de pago, iniciar checkout con Mercado Pago
    if (planToActivate === "ESPECIALISTA" || planToActivate === "PRO") {
      const checkoutRes = await createPlanCheckoutAction(
        res.storeSlug || storeSlug,
        storeSlug,
        planToActivate,
        email,
        name
      );

      setLoading(false);

      if (checkoutRes.success && checkoutRes.initPoint) {
        window.location.href = checkoutRes.initPoint;
        return;
      }
    }

    // Si eligió prueba de 15 días o fallback
    setLoading(false);
    if (typeof window !== "undefined") {
      localStorage.setItem("buyit_active_store", res.storeSlug || storeSlug);
    }
    router.push(`/admin?store=${res.storeSlug || storeSlug}`);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-zinc-900 flex flex-col justify-between p-4 sm:p-6">
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between pb-6">
        <BuyitLogo variant="full" size="md" />
        <span className="text-xs font-bold text-zinc-400">Paso {step} de 3</span>
      </div>

      {/* Contenedor del Wizard */}
      <div className="max-w-3xl w-full mx-auto my-auto py-2">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/80 shadow-xl space-y-6">
          {/* Barra de Progreso */}
          <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden flex">
            <div
              className="h-full bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* ============================================================== */}
          {/* PASO 1: PERFIL DEL COMERCIANTE */}
          {/* ============================================================== */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in max-w-xl mx-auto">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-buyit-purple/10 text-buyit-purple text-[11px] font-bold mb-2">
                  <User className="w-3.5 h-3.5" />
                  <span>Tu Perfil de Usuario</span>
                </div>
                <h1 className="text-2xl font-black text-zinc-900 tracking-tight">
                  ¡Te damos la bienvenida a buyit!
                </h1>
                <p className="text-xs text-zinc-500 mt-1">
                  Confirma tus datos de contacto para la administración de tu cuenta.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Valentina Rossi"
                    className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 focus:outline-none transition font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej: valentina@tumarca.com"
                    className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 focus:outline-none transition font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Teléfono / WhatsApp de Contacto *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej: 5491122334455"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 focus:outline-none transition font-medium"
                    />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    Aquí recibirás los pedidos y notificaciones de tus clientes.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!name.trim() || !email.trim() || !phone.trim()) {
                    setError("Completa tu nombre, correo electrónico y teléfono.");
                    return;
                  }
                  setError(null);
                  setStep(2);
                }}
                className="w-full mt-4 py-4 rounded-2xl bg-buyit-dark hover:bg-zinc-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98]"
              >
                <span>Continuar a Crear mi Tienda</span>
                <ArrowRight className="w-4 h-4 text-buyit-coral" />
              </button>
            </div>
          )}

          {/* ============================================================== */}
          {/* PASO 2: DATOS DE LA TIENDA Y SLUG */}
          {/* ============================================================== */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in max-w-xl mx-auto">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-buyit-coral/10 text-buyit-coral text-[11px] font-bold mb-2">
                  <Store className="w-3.5 h-3.5" />
                  <span>Tu Tienda Digital</span>
                </div>
                <h1 className="text-2xl font-black text-zinc-900 tracking-tight">
                  Configura tu Catálogo
                </h1>
                <p className="text-xs text-zinc-500 mt-1">
                  Elige el nombre y el enlace público de tu negocio.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Nombre del Negocio / Marca *
                  </label>
                  <input
                    type="text"
                    required
                    value={storeName}
                    onChange={(e) => handleStoreNameChange(e.target.value)}
                    placeholder="Ej: Aurora Concept Store"
                    className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 focus:outline-none transition font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Enlace de tu Tienda (Slug Único) *
                  </label>
                  <div className="flex items-center bg-zinc-50 border border-zinc-200 rounded-2xl px-3 py-1 focus-within:border-buyit-indigo focus-within:bg-white transition">
                    <span className="text-xs font-semibold text-zinc-400 select-none">
                      buyit.app/
                    </span>
                    <input
                      type="text"
                      required
                      value={storeSlug}
                      onChange={(e) =>
                        setStoreSlug(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9-]+/g, "-")
                        )
                      }
                      placeholder="aurora-store"
                      className="flex-1 bg-transparent py-2.5 px-1 text-sm font-bold text-buyit-purple focus:outline-none"
                    />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    Tus clientes ingresarán a este link para ver tu catálogo.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Dirección Física / Local (Opcional)
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ej: Honduras 4800, Palermo, CABA"
                    className="w-full px-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    CBU / CVU o Alias para Transferencias (Opcional)
                  </label>
                  <input
                    type="text"
                    value={bankCbu}
                    onChange={(e) => setBankCbu(e.target.value)}
                    placeholder="AURORA.STORE.MP o 0000003100012345678901"
                    className="w-full px-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm font-mono text-zinc-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-4 px-5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-sm transition"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!storeName.trim() || !storeSlug.trim()) {
                      setError("Indica el nombre y enlace de tu tienda.");
                      return;
                    }
                    setError(null);
                    setStep(3);
                  }}
                  className="flex-1 py-4 rounded-2xl bg-buyit-dark hover:bg-zinc-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98]"
                >
                  <span>Continuar a Elegir Plan</span>
                  <ArrowRight className="w-4 h-4 text-buyit-coral" />
                </button>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* PASO 3: SELECCIÓN DE PLAN O PRUEBA GRATIS DE 15 DÍAS */}
          {/* ============================================================== */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center max-w-xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[11px] font-bold mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>15 Días de Prueba Gratis Incluidos</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
                  Elige el plan ideal para tu negocio
                </h1>
                <p className="text-xs text-zinc-500 mt-1">
                  Comienza sin costo con 15 días gratis o escala de inmediato con cobro por Mercado Pago.
                </p>
              </div>

              {/* Grid de 3 Planes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* PLAN 1: PRINCIPIANTE */}
                <div
                  onClick={() => setSelectedPlan("PRINCIPIANTE")}
                  className={`rounded-3xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    selectedPlan === "PRINCIPIANTE"
                      ? "border-buyit-purple bg-buyit-purple/5 shadow-lg scale-[1.02]"
                      : "border-zinc-200 bg-white hover:border-zinc-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">
                        Principiante
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                        15 Días Gratis
                      </span>
                    </div>
                    <div className="text-2xl font-black text-zinc-900">
                      $19.000 <span className="text-xs font-normal text-zinc-400">/mes</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 pb-3 border-b border-zinc-100">
                      Profesionalizá tus ventas con un sistema ordenado.
                    </p>

                    <ul className="py-3 space-y-2 text-xs text-zinc-600">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Hasta <strong>50 productos</strong></span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Cobros Mercado Pago</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Envíos por zonas</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>1 cupón de descuento activo</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Tablero Kanban de pedidos</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleFinishOnboarding("PRINCIPIANTE")}
                    disabled={loading}
                    className="w-full mt-3 py-2.5 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <span>Comenzar 15 Días Gratis</span>
                    <ArrowRight className="w-3.5 h-3.5 text-buyit-coral" />
                  </button>
                </div>

                {/* PLAN 2: ESPECIALISTA */}
                <div
                  onClick={() => setSelectedPlan("ESPECIALISTA")}
                  className={`rounded-3xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    selectedPlan === "ESPECIALISTA"
                      ? "border-buyit-purple bg-buyit-purple/5 shadow-lg scale-[1.02]"
                      : "border-zinc-200 bg-white hover:border-zinc-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-black uppercase tracking-wider text-buyit-purple">
                        Especialista
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-buyit-purple/10 text-buyit-purple text-[10px] font-bold">
                        Recomendado
                      </span>
                    </div>
                    <div className="text-2xl font-black text-zinc-900">
                      $25.500 <span className="text-xs font-normal text-zinc-400">/mes</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 pb-3 border-b border-zinc-100">
                      Optimizá y escalá con datos estratégicos.
                    </p>

                    <ul className="py-3 space-y-2 text-xs text-zinc-600">
                      <li className="flex items-center gap-2 font-medium">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span>Hasta <strong>250 productos</strong></span>
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span className="text-emerald-700 font-bold">Sin marca de agua buyit</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span>Hasta 10 cupones activos</span>
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span className="text-buyit-purple font-bold">Banner publicitario hero</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span>Dominio propio (.com / .ar)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span>Métricas y analíticas</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-buyit-purple shrink-0" />
                        <span>Soporte Estándar WhatsApp</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleFinishOnboarding("ESPECIALISTA")}
                    disabled={loading}
                    className="w-full mt-3 py-2.5 rounded-xl bg-buyit-purple hover:bg-buyit-indigo text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Pagar con Mercado Pago</span>
                  </button>
                </div>

                {/* PLAN 3: PRO */}
                <div
                  onClick={() => setSelectedPlan("PRO")}
                  className={`rounded-3xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                    selectedPlan === "PRO"
                      ? "border-buyit-magenta bg-gradient-to-b from-buyit-magenta/10 to-transparent shadow-xl scale-[1.02]"
                      : "border-zinc-200 bg-white hover:border-zinc-300"
                  }`}
                >
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                    ★ EL MÁS ELEGIDO
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-black uppercase tracking-wider text-buyit-magenta flex items-center gap-1">
                        <Crown className="w-3.5 h-3.5" />
                        PRO ★
                      </span>
                    </div>
                    <div className="text-2xl font-black text-zinc-900">
                      $35.000 <span className="text-xs font-normal text-zinc-400">/mes</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 pb-3 border-b border-zinc-100">
                      Herramientas enterprise para liderar tu sector.
                    </p>

                    <ul className="py-3 space-y-2 text-xs text-zinc-600">
                      <li className="flex items-center gap-2 font-bold text-zinc-900">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span>Productos ILIMITADOS</span>
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span className="text-emerald-700 font-bold">Sin marca de agua</span>
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span>Cupones ilimitados</span>
                      </li>
                      <li className="flex items-center gap-2 font-medium">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span className="text-buyit-magenta font-bold">Banner publicitario hero</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span>Dominio web personalizado</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span>Métricas avanzadas</span>
                      </li>
                      <li className="flex items-center gap-2 font-bold text-buyit-indigo">
                        <Check className="w-3.5 h-3.5 text-buyit-magenta shrink-0" />
                        <span>Soporte VIP Prioritario 24/7</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleFinishOnboarding("PRO")}
                    disabled={loading}
                    className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md active:scale-95"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Pagar con Mercado Pago</span>
                  </button>
                </div>
              </div>

              {/* Botón Volver y Botón Principal Dinámico */}
              <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="py-3 px-5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-xs sm:text-sm transition flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleFinishOnboarding(selectedPlan)}
                  disabled={loading}
                  className="py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition active:scale-95 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Procesando...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {selectedPlan === "PRINCIPIANTE"
                          ? "Activar con 15 Días de Prueba Gratis"
                          : `Continuar al Cobro de Plan ${selectedPlan}`}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-xl w-full mx-auto text-center text-xs text-zinc-400">
        buyit WhatsApp Commerce SaaS
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAFAFC] flex items-center justify-center p-4">
          <Loader2 className="w-6 h-6 animate-spin text-buyit-purple" />
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
