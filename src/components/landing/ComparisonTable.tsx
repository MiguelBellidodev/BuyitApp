"use client";

import React from "react";
import { Check, Minus, Sparkles } from "lucide-react";

interface FeatureRow {
  name: string;
  principiante: string | boolean;
  especialista: string | boolean;
  pro: string | boolean;
}

const FEATURES: FeatureRow[] = [
  {
    name: "Productos en catálogo",
    principiante: "Hasta 50 productos",
    especialista: "Hasta 250 productos",
    pro: "Ilimitados",
  },
  {
    name: "Enlaces de cobro Mercado Pago",
    principiante: true,
    especialista: true,
    pro: true,
  },
  {
    name: "Cálculo de envío por zonas / barrios",
    principiante: true,
    especialista: true,
    pro: true,
  },
  {
    name: "Motor de Cupones de descuento",
    principiante: "1 cupón activo",
    especialista: "Hasta 10 cupones",
    pro: "Cupones Ilimitados",
  },
  {
    name: "Tablero Kanban de pedidos",
    principiante: true,
    especialista: true,
    pro: true,
  },
  {
    name: "Dominio web personalizado (.com / .ar)",
    principiante: false,
    especialista: true,
    pro: true,
  },
  {
    name: "Sin marca de agua de la plataforma",
    principiante: false,
    especialista: true,
    pro: true,
  },
  {
    name: "Métricas y analíticas avanzadas",
    principiante: false,
    especialista: true,
    pro: true,
  },
  {
    name: "Banner publicitario hero en portada",
    principiante: false,
    especialista: true,
    pro: true,
  },
  {
    name: "Soporte prioritario por WhatsApp 24/7",
    principiante: false,
    especialista: "Soporte Estándar",
    pro: "Soporte VIP Prioritario",
  },
];

export const ComparisonTable: React.FC = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-buyit-purple" />
            <span>Transparencia Total</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Comparativa detallada de funcionalidades
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Compara cada aspecto técnico para elegir el plan ideal según la escala de tu negocio.
          </p>
        </div>

        {/* Contenedor de Cristal para la Tabla */}
        <div className="rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.4)] overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            {/* Header */}
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-4 sm:p-5 font-bold text-white w-1/3">
                  Funcionalidad
                </th>
                <th className="p-4 sm:p-5 font-bold text-zinc-300 text-center w-1/5">
                  Principiante
                </th>
                <th className="p-4 sm:p-5 font-bold text-zinc-300 text-center w-1/5">
                  Especialista
                </th>
                <th className="p-4 sm:p-5 font-black text-buyit-coral text-center w-1/5 bg-white/[0.02]">
                  PRO ★
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y divide-white/5">
              {FEATURES.map((feat, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="p-4 sm:p-5 font-medium text-zinc-300">
                    {feat.name}
                  </td>

                  {/* Principiante */}
                  <td className="p-4 sm:p-5 text-center">
                    {typeof feat.principiante === "boolean" ? (
                      feat.principiante ? (
                        <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                      ) : (
                        <Minus className="w-4 h-4 text-zinc-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-zinc-400 text-xs font-semibold">
                        {feat.principiante}
                      </span>
                    )}
                  </td>

                  {/* Especialista */}
                  <td className="p-4 sm:p-5 text-center">
                    {typeof feat.especialista === "boolean" ? (
                      feat.especialista ? (
                        <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                      ) : (
                        <Minus className="w-4 h-4 text-zinc-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-zinc-300 text-xs font-semibold">
                        {feat.especialista}
                      </span>
                    )}
                  </td>

                  {/* PRO */}
                  <td className="p-4 sm:p-5 text-center bg-white/[0.02]">
                    {typeof feat.pro === "boolean" ? (
                      feat.pro ? (
                        <Check className="w-4 h-4 text-buyit-coral mx-auto" />
                      ) : (
                        <Minus className="w-4 h-4 text-zinc-600 mx-auto" />
                      )
                    ) : (
                      <span className="text-white text-xs font-black">
                        {feat.pro}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
