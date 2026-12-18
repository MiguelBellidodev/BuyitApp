"use client";

import React, { useState } from "react";
import {
  Clock,
  CheckCircle2,
  Package,
  Truck,
  XCircle,
  MoreVertical,
  ExternalLink,
  MessageSquare,
  FileSpreadsheet,
  Download,
  Calendar,
  Check,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { exportOrdersToExcel, ExportableOrder } from "@/lib/excel-export";

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "IN_PREPARATION"
  | "DELIVERED"
  | "CANCELLED";

export interface AdminOrder extends ExportableOrder {}

const INITIAL_MOCK_ORDERS: AdminOrder[] = [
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
    address: "Av. Cabildo 2240, Belgrano, CABA",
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
    paymentStatus: "PENDING",
    createdAt: "04/11/2026 21:45",
    itemsCount: 2,
    itemsSummary: "1x Remera Oversize Vintage + 1x Hoodie Heavyweight",
    address: "Retiro en Local Central",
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
    paymentStatus: "IN_PREPARATION",
    createdAt: "04/11/2026 19:30",
    itemsCount: 1,
    itemsSummary: "1x Remera Oversize Acid Washed [Talle: M]",
    address: "Gorriti 4800, Palermo, CABA",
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
    itemsSummary: "1x Hoodie Heavyweight 'Cyberpunk Violet' [Talle: L]",
    address: "Humboldt 1980, Palermo Hollywood, CABA",
    deliveryCost: 3000,
  },
  {
    id: "ord-5",
    orderNumber: 548,
    securityCode: "DD66-PP11-Z3VV",
    customerName: "Valeria Rossi",
    customerPhone: "5491155443322",
    total: 29000,
    deliveryType: "DELIVERY",
    paymentMethod: "MERCADO_PAGO",
    paymentStatus: "DELIVERED",
    createdAt: "02/11/2026 14:20",
    itemsCount: 2,
    itemsSummary: "2x Remeras Básicas Premium [Talle: S]",
    address: "Av. Santa Fe 3400, CABA",
    deliveryCost: 3000,
  },
  {
    id: "ord-6",
    orderNumber: 547,
    securityCode: "EE77-QQ22-W4XX",
    customerName: "Esteban Quiroga",
    customerPhone: "5491177889900",
    total: 52000,
    deliveryType: "PICKUP",
    paymentMethod: "TRANSFER",
    paymentStatus: "PAID",
    createdAt: "01/11/2026 11:10",
    itemsCount: 1,
    itemsSummary: "1x Campera Bomber Streetwear [Talle: XL]",
    address: "Retiro en Local Central",
    deliveryCost: 0,
  },
  {
    id: "ord-7",
    orderNumber: 546,
    securityCode: "FF88-RR33-V5YY",
    customerName: "Sofía Navarro",
    customerPhone: "5491133221100",
    total: 16500,
    deliveryType: "DELIVERY",
    paymentMethod: "MERCADO_PAGO",
    paymentStatus: "IN_PREPARATION",
    createdAt: "01/11/2026 09:45",
    itemsCount: 1,
    itemsSummary: "1x Gorra Snapback Bordada Premium",
    address: "Thames 1450, Palermo Soho, CABA",
    deliveryCost: 3000,
  },
  {
    id: "ord-8",
    orderNumber: 545,
    securityCode: "GG99-SS44-U6ZZ",
    customerName: "Nicolás Benítez",
    customerPhone: "5491188990011",
    total: 31000,
    deliveryType: "DELIVERY",
    paymentMethod: "TRANSFER",
    paymentStatus: "CANCELLED",
    createdAt: "31/10/2026 16:00",
    itemsCount: 1,
    itemsSummary: "1x Pantalón Cargo Denim (Cancelado por falta de comprobante)",
    address: "Av. Las Heras 2100, Recoleta, CABA",
    deliveryCost: 3500,
  },
];

const COLUMNS: {
  id: OrderStatus;
  title: string;
  icon: any;
  color: string;
  badgeBg: string;
}[] = [
  {
    id: "PENDING",
    title: "Pendiente",
    icon: Clock,
    color: "text-amber-600",
    badgeBg: "bg-amber-100 text-amber-800",
  },
  {
    id: "PAID",
    title: "Pagado",
    icon: CheckCircle2,
    color: "text-emerald-600",
    badgeBg: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "IN_PREPARATION",
    title: "En Preparación",
    icon: Package,
    color: "text-indigo-600",
    badgeBg: "bg-indigo-100 text-indigo-800",
  },
  {
    id: "DELIVERED",
    title: "Entregado",
    icon: Truck,
    color: "text-sky-600",
    badgeBg: "bg-sky-100 text-sky-800",
  },
  {
    id: "CANCELLED",
    title: "Cancelado",
    icon: XCircle,
    color: "text-red-600",
    badgeBg: "bg-red-100 text-red-800",
  },
];

export const KanbanBoard: React.FC = () => {
  // Las tiendas nuevas arrancan limpias en 0 pedidos reales
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [selectedMonth, setSelectedMonth] = useState("Noviembre_2026");
  const [exportedSuccess, setExportedSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const moveOrder = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, paymentStatus: newStatus } : o))
    );
  };

  const handleExportExcel = () => {
    if (orders.length === 0) {
      alert("No hay pedidos registrados para exportar todavía.");
      return;
    }
    exportOrdersToExcel(orders, selectedMonth);
    setExportedSuccess(true);
    setTimeout(() => setExportedSuccess(false), 4000);
  };

  const handleCopyLink = () => {
    const storeUrl = typeof window !== "undefined" ? `${window.location.origin}/urban-style` : "https://buyit-xi.vercel.app/urban-style";
    navigator.clipboard.writeText(storeUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleLoadDemoOrders = () => {
    setOrders(INITIAL_MOCK_ORDERS);
  };

  const handleClearOrders = () => {
    setOrders([]);
  };

  return (
    <div className="space-y-4">
      {/* Barra Superior con Selector de Mes y Botón Exportar Excel */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-3xl border border-zinc-200/80 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-zinc-900">
            Tablero Kanban de Pedidos
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Mueve los pedidos a través de su ciclo de vida y exporta reportes mensuales para tu contabilidad.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Selector de Mes */}
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-700">
            <Calendar className="w-3.5 h-3.5 text-buyit-purple" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-transparent text-xs font-bold text-zinc-800 focus:outline-none cursor-pointer"
            >
              <option value="Noviembre_2026">Noviembre 2026 (Mes Actual)</option>
              <option value="Octubre_2026">Octubre 2026</option>
              <option value="Septiembre_2026">Septiembre 2026</option>
              <option value="Historico_Completo">Histórico Completo</option>
            </select>
          </div>

          {/* Botón Exportar Excel */}
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm active:scale-95"
            title="Descargar planilla compatible con Microsoft Excel"
          >
            {exportedSuccess ? (
              <Check className="w-4 h-4 text-emerald-200" />
            ) : (
              <FileSpreadsheet className="w-4 h-4" />
            )}
            <span>
              {exportedSuccess ? "¡Excel Descargado!" : "Exportar Excel (.csv)"}
            </span>
          </button>
        </div>
      </div>

      {exportedSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Se ha generado y descargado el archivo <strong>Reporte_Mensual_Pedidos_buyit_{selectedMonth}.csv</strong> con {orders.length} pedidos y resumen contable.
            </span>
          </div>
        </div>
      )}

      {/* Alerta de Estado Limpio (0 Pedidos) */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-buyit-purple/10 text-buyit-purple flex items-center justify-center shrink-0">
              <Package className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-zinc-900">
                  Tu Tablero está Listo y en 0 Pedidos
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                  Datos 100% Reales
                </span>
              </div>
              <p className="text-xs text-zinc-500 mt-1 max-w-xl">
                Los pedidos que tus clientes envíen por WhatsApp o abonen con Mercado Pago se organizarán automáticamente aquí en tiempo real.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <button
              onClick={handleCopyLink}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-buyit-purple hover:bg-buyit-indigo text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs active:scale-95"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
              <span>{copiedLink ? "¡Link Copiado!" : "Compartir Mi Tienda"}</span>
            </button>
            <button
              onClick={handleLoadDemoOrders}
              className="px-3.5 py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-semibold transition"
              title="Cargar 8 pedidos de prueba para simular el tablero"
            >
              Cargar Pedidos de Prueba
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between px-2 text-xs text-zinc-500">
          <span>Mostrando <strong>{orders.length} pedidos</strong> en el ciclo de trabajo.</span>
          <button
            onClick={handleClearOrders}
            className="text-[11px] font-bold text-red-600 hover:underline"
          >
            Restablecer a 0 pedidos reales
          </button>
        </div>
      )}

      {/* Columnas Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => {
          const colOrders = orders.filter((o) => o.paymentStatus === col.id);
          const Icon = col.icon;

          return (
            <div
              key={col.id}
              className="bg-zinc-50 rounded-3xl p-3.5 border border-zinc-200/80 flex flex-col min-w-[260px]"
            >
              {/* Header Columna */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200/60 mb-3">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${col.color}`} />
                  <span className="font-bold text-xs text-zinc-800 uppercase tracking-wider">
                    {col.title}
                  </span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-black ${col.badgeBg}`}>
                  {colOrders.length}
                </span>
              </div>

              {/* Lista de Tarjetas de Pedido */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[650px] pr-1">
                {colOrders.length === 0 ? (
                  <div className="py-8 text-center text-xs text-zinc-400">
                    Sin pedidos en este estado
                  </div>
                ) : (
                  colOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl p-3.5 border border-zinc-200 shadow-sm hover:shadow-md transition space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-xs text-zinc-900">
                          #{order.orderNumber}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {order.securityCode}
                        </span>
                      </div>

                      <div>
                        <p className="font-bold text-xs text-zinc-800 line-clamp-1">
                          {order.customerName}
                        </p>
                        <p className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">
                          {order.itemsSummary}
                        </p>
                      </div>

                      <div className="text-[10px] text-zinc-400 flex items-center justify-between">
                        <span>{order.createdAt}</span>
                        <span className="font-medium text-zinc-600">
                          {order.deliveryType === "DELIVERY" ? "Envío" : "Retiro Local"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-zinc-50">
                        <span className="font-black text-xs text-zinc-950">
                          ${formatCurrency(order.total)}
                        </span>
                        <span className="text-[10px] text-zinc-400">
                          {order.paymentMethod === "MERCADO_PAGO" ? "MP Online" : "Transferencia"}
                        </span>
                      </div>

                      {/* Botones de acción rápida / cambio de estado */}
                      <div className="pt-1 flex items-center justify-between gap-1">
                        <a
                          href={`https://wa.me/${order.customerPhone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition"
                          title="Contactar al cliente por WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </a>

                        <div className="flex gap-1">
                          {col.id !== "PAID" && col.id === "PENDING" && (
                            <button
                              onClick={() => moveOrder(order.id, "PAID")}
                              className="px-2 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700 transition"
                            >
                              Aprobar
                            </button>
                          )}
                          {col.id === "PAID" && (
                            <button
                              onClick={() => moveOrder(order.id, "IN_PREPARATION")}
                              className="px-2 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-bold hover:bg-indigo-700 transition"
                            >
                              Preparar
                            </button>
                          )}
                          {col.id === "IN_PREPARATION" && (
                            <button
                              onClick={() => moveOrder(order.id, "DELIVERED")}
                              className="px-2 py-1 rounded-lg bg-sky-600 text-white text-[10px] font-bold hover:bg-sky-700 transition"
                            >
                              Entregar
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
