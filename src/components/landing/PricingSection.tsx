"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight, Zap } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export const PricingSection: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  // Precios mensuales base
  const plans = [
    {
      id: "principiante",
      name: "PRINCIPIANTE",
      subtitle: "Profesionalizá tus ventas por WhatsApp con un sistema ordenado",
      monthlyPrice: 19000,
      annualPrice: Math.round(19000 * 0.8), // 20% OFF
      isFeatured: false,
      benefits: [
        "Tenés productos con potencial pero perdés ventas por falta de organización.",
        "Querés reemplazar las fotos sueltas con un catálogo profesional que genere confianza.",
        "Necesitás una solución inmediata sin invertir tiempo en aprender sistemas complejos.",
      ],
      buttonStyle:
        "border border-white/20 bg-white/5 hover:bg-white/10 text-white shadow-sm",
    },
    {
      id: "especialista",
      name: "ESPECIALISTA",
      subtitle: "Optimizá y escalá tu operación de ventas con datos estratégicos",
      monthlyPrice: 25500,
      annualPrice: Math.round(25500 * 0.8),
      isFeatured: false,
      benefits: [
        "Ya tenés un flujo de ventas estable pero querés multiplicar resultados sin duplicar esfuerzo.",
        "Necesitás datos precisos para optimizar inversión en marketing y tomar decisiones estratégicas.",
        "Buscás automatizar procesos operativos para concentrarte en el crecimiento del negocio.",
      ],
      buttonStyle:
        "bg-white text-zinc-950 hover:bg-zinc-100 shadow-md",
    },
    {
      id: "pro",
      name: "PRO",
      badge: "EL MÁS ELEGIDO",
      subtitle: "Herramientas enterprise para liderar tu mercado",
      monthlyPrice: 35000,
      annualPrice: Math.round(35000 * 0.8),
      isFeatured: true,
      benefits: [
        "Tu negocio opera a gran escala y necesitás funcionalidades que reflejen tu nivel profesional.",
        "Competís directamente con empresas establecidas y requerís herramientas de su categoría.",
        "Buscás posicionarte como referente en tu sector con una operación impecable.",
      ],
      buttonStyle:
        "bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white shadow-[0_0_28px_rgba(99,102,241,0.5)] hover:shadow-[0_0_36px_rgba(99,102,241,0.8)]",
    },
  ];

  return (
    <section id="precios" className="py-24 px-4 relative">
      {/* Glow de Fondo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-buyit-indigo/15 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Cabecera */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-buyit-coral" />
            <span>Planes Transparentes</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Inversión simple. Sin sorpresas.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            0% de comisiones por venta. Lo que vendes es 100% tuyo.
          </p>

          {/* Selector Mensual / Anual con Descuento */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span
              className={`text-xs font-bold cursor-pointer transition ${
                !isAnnual ? "text-white" : "text-zinc-500"
              }`}
              onClick={() => setIsAnnual(false)}
            >
              Facturación Mensual
            </span>

            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 rounded-full bg-white/10 border border-white/20 p-1 flex items-center transition relative backdrop-blur-md"
            >
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-r from-buyit-coral to-buyit-magenta shadow-md transition-transform duration-300 ${
                  isAnnual ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>

            <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setIsAnnual(true)}>
              <span
                className={`text-xs font-bold transition ${
                  isAnnual ? "text-white" : "text-zinc-500"
                }`}
              >
                Anual
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-black uppercase">
                -20% OFF
              </span>
            </div>
          </div>
        </div>

        {/* Grid de 3 Planes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {plans.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.isFeatured
                    ? "bg-gradient-to-b from-white/[0.14] to-white/[0.04] backdrop-blur-2xl border-2 border-buyit-purple/60 shadow-[0_0_50px_rgba(168,85,247,0.25)] scale-[1.02] lg:-translate-y-2"
                    : "bg-white/[0.05] backdrop-blur-xl border border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.4)] hover:border-white/30"
                }`}
              >
                {/* Badge "EL MÁS ELEGIDO" si corresponde */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white text-[10px] font-black tracking-wider uppercase shadow-[0_0_20px_rgba(217,70,239,0.7)] flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-current" />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Título y Subtítulo */}
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tight">
                      Plan {plan.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 min-h-[36px] leading-relaxed">
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Precio */}
                  <div className="pt-2 border-t border-white/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        ${formatCurrency(price)}
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">/mes</span>
                    </div>
                    {isAnnual && (
                      <p className="text-[11px] text-emerald-400 font-semibold mt-1">
                        Facturado anualmente (Ahorrás ${formatCurrency((plan.monthlyPrice - plan.annualPrice) * 12)} al año)
                      </p>
                    )}
                  </div>

                  {/* Beneficios con Checkmarks */}
                  <div className="space-y-3 pt-3">
                    <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                      ¿Por qué elegir este plan?
                    </p>
                    {plan.benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/20">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                          {b}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Botón de Acción */}
                <div className="pt-8 mt-6 border-t border-white/10">
                  <Link
                    href={`/onboarding?plan=${plan.id}`}
                    className={`w-full py-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${plan.buttonStyle}`}
                  >
                    <span>Lo quiero</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
