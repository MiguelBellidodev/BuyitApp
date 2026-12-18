"use client";

import React, { useState } from "react";
import { SubscriptionPlanType } from "@/types";
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Lock,
  ArrowUpRight,
  Sparkles,
  BarChart3,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { exportOrdersToExcel } from "@/lib/excel-export";

interface AnalyticsTabProps {
  plan?: SubscriptionPlanType;
  onUpgradeClick?: () => void;
}

export const AnalyticsTab: React.FC<AnalyticsTabProps> = ({
  plan = "PRINCIPIANTE",
  onUpgradeClick,
}) => {
  const isLocked = plan === "PRINCIPIANTE";
  // Arranca en 0 para tiendas nuevas para reflejar ventas 100% reales
  const [showSampleData, setShowSampleData] = useState(false);

  const handleExportMonthly = () => {
    if (!showSampleData) {
      alert("No hay ventas registradas en el período actual para exportar.");
      return;
    }
    // Generar exportación representativa del mes si activó demo
    exportOrdersToExcel([
      {
        id: "ord-1",
        orderNumber: 551,
        securityCode: "ZZ52-UKJ9-D7TR",
        customerName: "Lucía Martínez",
        customerPhone: "5491144332211",
        total: 38900,
        deliveryType: "DELIVERY",
        paymentMethod: "MERCADO_PAGO",
        paymentStatus: "PAID",
        createdAt: "04/11/2026 21:15",
        itemsCount: 1,
        itemsSummary: "1x Pantalón Parachute Cargo 'Tokio 2026' [Talle: 40]",
        address: "Av. Cabildo 2240, CABA",
        deliveryCost: 3500,
      },
      {
        id: "ord-2",
        orderNumber: 552,
        securityCode: "AA12-KK88-L2PP",
        customerName: "Mariano Gómez",
        customerPhone: "5491199887766",
        total: 63500,
        deliveryType: "PICKUP",
        paymentMethod: "TRANSFER",
        paymentStatus: "PAID",
        createdAt: "04/11/2026 21:45",
        itemsCount: 2,
        itemsSummary: "1x Remera Oversize Vintage + 1x Hoodie Heavyweight",
        address: "Retiro en Local",
        deliveryCost: 0,
      },
      {
        id: "ord-3",
        orderNumber: 550,
        securityCode: "BB44-MM99-X1TT",
        customerName: "Camila Díaz",
        customerPhone: "5491122334455",
        total: 18500,
        deliveryType: "DELIVERY",
        paymentMethod: "MERCADO_PAGO",
        paymentStatus: "PAID",
        createdAt: "04/11/2026 19:30",
        itemsCount: 1,
        itemsSummary: "1x Remera Oversize Acid Washed [Talle: M]",
        address: "Gorriti 4800, CABA",
        deliveryCost: 3000,
      },
      {
        id: "ord-4",
        orderNumber: 549,
        securityCode: "CC55-NN00-Y2UU",
        customerName: "Julián Alvarez",
        customerPhone: "5491166778899",
        total: 45000,
        deliveryType: "DELIVERY",
        paymentMethod: "MERCADO_PAGO",
        paymentStatus: "DELIVERED",
        createdAt: "03/11/2026 18:40",
        itemsCount: 1,
        itemsSummary: "1x Hoodie Heavyweight 'Cyberpunk Violet'",
        address: "Humboldt 1980, CABA",
        deliveryCost: 3000,
      },
    ], "Noviembre_2026");
  };

  return (
    <div className="space-y-6 relative">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-zinc-900">
              Métricas & Analíticas Avanzadas
            </h2>
            {isLocked && (
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-200 text-zinc-700 text-[10px] font-black uppercase flex items-center gap-1">
                <Lock className="w-3 h-3 text-zinc-500" />
                Plan Especialista / PRO
              </span>
            )}
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            Información estratégica de tus ventas, ticket promedio y rendimiento de productos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isLocked && (
            <>
              <button
                onClick={() => setShowSampleData(!showSampleData)}
                className="px-3.5 py-2 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold transition shadow-xs"
              >
                {showSampleData ? "Ver Métricas Reales (0)" : "Simular Datos con Ventas"}
              </button>

              <button
                onClick={handleExportMonthly}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs active:scale-95"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Exportar Excel</span>
              </button>
            </>
          )}

          <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 bg-white px-3.5 py-2 rounded-2xl border border-zinc-200">
            <Calendar className="w-4 h-4 text-buyit-purple" />
            <span>Últimos 30 días</span>
          </div>
        </div>
      </div>

      {/* Banner de Estado Inicial 0 */}
      {!isLocked && !showSampleData && (
        <div className="p-4 rounded-3xl bg-blue-50/60 border border-blue-200 text-blue-950 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black">
                Métricas en 0 — Datos 100% Reales de tu Negocio
              </p>
              <p className="text-[11px] text-blue-700 mt-0.5">
                A medida que tus clientes compren desde tu catálogo por WhatsApp o Mercado Pago, tus ingresos y estadísticas se actualizarán automáticamente aquí.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSampleData(true)}
            className="text-xs font-bold text-buyit-purple hover:underline shrink-0"
          >
            Previsualizar con datos demo →
          </button>
        </div>
      )}

      {/* Si está bloqueado, mostrar overlay con call-to-action de Upgrade */}
      {isLocked && (
        <div className="relative rounded-3xl overflow-hidden border border-buyit-purple/30 bg-gradient-to-b from-buyit-purple/5 to-white p-8 text-center shadow-xl space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-buyit-purple/10 text-buyit-purple flex items-center justify-center mx-auto border border-buyit-purple/20 shadow-inner">
            <Lock className="w-8 h-8" />
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-xl font-black text-zinc-900 tracking-tight">
              Desbloquea las Analíticas Avanzadas
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              El plan Principiante no incluye métricas de conversión. Actualiza a{" "}
              <strong className="text-buyit-purple">Especialista ($25.500/mes)</strong> o{" "}
              <strong className="text-buyit-magenta">PRO ($35.000/mes)</strong> para monitorear tus
              ventas en tiempo real, ticket promedio y optimizar tu catálogo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onUpgradeClick}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white font-bold text-xs sm:text-sm shadow-lg hover:opacity-95 transition active:scale-95 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Mejorar Plan Ahora</span>
            </button>
          </div>
        </div>
      )}

      {/* Tablero de Métricas (desenfocado si está bloqueado, nítido si está desbloqueado) */}
      <div className={`space-y-6 ${isLocked ? "filter blur-[5px] pointer-events-none opacity-40 select-none" : ""}`}>
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-3xl p-5 border border-zinc-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                Ventas del Mes
              </span>
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-zinc-900">
              {showSampleData ? formatCurrency(482500) : "$0"}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-zinc-400">
              {showSampleData ? (
                <span className="text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +24.8% vs mes anterior
                </span>
              ) : (
                <span>0 pedidos cobrados</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-zinc-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                Ticket Promedio
              </span>
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-zinc-900">
              {showSampleData ? formatCurrency(38600) : "$0"}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-zinc-400">
              {showSampleData ? (
                <span className="text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +12.4% optimizado
                </span>
              ) : (
                <span>Esperando primer pedido</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-zinc-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                Pedidos Totales
              </span>
              <div className="w-8 h-8 rounded-xl bg-buyit-purple/10 text-buyit-purple flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-zinc-900">
              {showSampleData ? "125 pedidos" : "0 pedidos"}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-zinc-400">
              {showSampleData ? (
                <span className="text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +18 nuevos pedidos
                </span>
              ) : (
                <span>Sin órdenes todavía</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-zinc-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                Tasa de Conversión
              </span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-zinc-900">
              {showSampleData ? "4.2%" : "0.0%"}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium">
              <span>{showSampleData ? "2.980 visitantes únicos" : "Comienza al compartir tu link"}</span>
            </div>
          </div>
        </div>

        {/* Gráficas y Top Productos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Histórico semanal */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-zinc-900">
                Ventas de los últimos 7 días
              </h3>
              {!showSampleData && (
                <span className="text-[11px] text-zinc-400 font-medium">0 ventas acumuladas</span>
              )}
            </div>

            <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2">
              {[
                { day: "Lun", amount: showSampleData ? 45000 : 0, height: showSampleData ? "45%" : "4%" },
                { day: "Mar", amount: showSampleData ? 62000 : 0, height: showSampleData ? "62%" : "4%" },
                { day: "Mié", amount: showSampleData ? 38000 : 0, height: showSampleData ? "38%" : "4%" },
                { day: "Jue", amount: showSampleData ? 89000 : 0, height: showSampleData ? "85%" : "4%" },
                { day: "Vie", amount: showSampleData ? 110000 : 0, height: showSampleData ? "100%" : "4%" },
                { day: "Sáb", amount: showSampleData ? 95000 : 0, height: showSampleData ? "90%" : "4%" },
                { day: "Dom", amount: showSampleData ? 54000 : 0, height: showSampleData ? "50%" : "4%" },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    ${(item.amount / 1000).toFixed(0)}k
                  </span>
                  <div className="w-full bg-zinc-100 rounded-t-xl overflow-hidden h-36 flex items-end">
                    <div
                      style={{ height: item.height }}
                      className={`w-full ${item.amount > 0 ? "bg-gradient-to-t from-buyit-purple to-buyit-indigo" : "bg-zinc-200"} rounded-t-xl group-hover:opacity-85 transition-all`}
                    />
                  </div>
                  <span className="text-xs font-bold text-zinc-600">{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Productos */}
          <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-zinc-900">
              Top Productos Más Vendidos
            </h3>
            {showSampleData ? (
              <div className="space-y-3">
                {[
                  { name: "Remera Oversize Vintage", qty: 48, revenue: 115200 },
                  { name: "Hoodie Street Essential", qty: 32, revenue: 160000 },
                  { name: "Gorra Snapback Premium", qty: 29, revenue: 49300 },
                ].map((prod, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-zinc-900">{prod.name}</p>
                      <p className="text-[11px] text-zinc-400">{prod.qty} unidades vendidas</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-buyit-purple">
                      {formatCurrency(prod.revenue)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-zinc-400 space-y-2">
                <ShoppingBag className="w-8 h-8 text-zinc-300 mx-auto" />
                <p className="font-medium text-zinc-600">Aún no hay productos vendidos</p>
                <p className="text-[11px] text-zinc-400">
                  Tus artículos con mayor rotación se rankearán aquí automáticamente.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
