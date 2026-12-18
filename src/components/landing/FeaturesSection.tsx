"use client";

import React from "react";
import {
  Smartphone,
  CreditCard,
  Layers,
  Ticket,
  MapPin,
  MessageSquare,
} from "lucide-react";

const FEATURES_LIST = [
  {
    icon: Smartphone,
    title: "Storefront Mobile-First Instantáneo",
    description:
      "Carga en menos de 1.5 segundos en cualquier celular. Tus clientes exploran categorías, seleccionan variantes (talles, colores, aromas) y observan imágenes con zoom.",
    iconBg: "bg-[#27141f] border-red-500/25",
    iconColor: "text-[#f87171]",
  },
  {
    icon: CreditCard,
    title: "Mercado Pago & Transferencias Directas",
    description:
      "Genera enlaces de cobro con Checkout Pro automático o muestra tu CBU, CVU y Alias con copiado en 1 clic. Sin intermediarios en tu dinero.",
    iconBg: "bg-[#10233b] border-sky-500/25",
    iconColor: "text-[#38bdf8]",
  },
  {
    icon: MessageSquare,
    title: "Mensajes de WhatsApp Preformateados",
    description:
      "Recibe pedidos limpios y estructurados con número secuencial (#551), código único (ZZ52-UKJ9-D7TR), dirección de envío y detalle de productos.",
    iconBg: "bg-[#0d2a23] border-emerald-500/25",
    iconColor: "text-[#34d399]",
  },
  {
    icon: Layers,
    title: "Tablero Kanban de Despachos",
    description:
      "Mueve tus pedidos entre Pendiente, Pagado, En Preparación y Entregado. Mantén a tu equipo de cocina o empaque perfectamente sincronizado.",
    iconBg: "bg-[#25173c] border-purple-500/25",
    iconColor: "text-[#c084fc]",
  },
  {
    icon: Ticket,
    title: "Motor de Cupones & Promociones",
    description:
      "Crea descuentos porcentuales (ej: 15% OFF) o montos fijos, con límites de uso, compras mínimas y fechas de caducidad para tus campañas.",
    iconBg: "bg-[#2f132b] border-pink-500/25",
    iconColor: "text-[#f472b6]",
  },
  {
    icon: MapPin,
    title: "Zonas de Envío & Retiro en Local",
    description:
      "Calcula el costo exacto de moto o correo según el barrio o localidad seleccionada por el cliente, o permíteles retirar gratis en tu sucursal.",
    iconBg: "bg-[#2c2210] border-amber-500/25",
    iconColor: "text-[#fbbf24]",
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section id="caracteristicas" className="py-28 px-4 relative">
      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Encabezado Principal */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1]">
            Todo lo que necesitas para <br />
            escalar tus ventas
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto font-normal">
            Diseñado meticulosamente para eliminar la fricción entre el interés del cliente y el cobro final.
          </p>
        </div>

        {/* Grid de 6 Tarjetas Estilo Glassmorphism Premium */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES_LIST.map((feat, idx) => {
            const Icon = feat.icon;

            return (
              <div
                key={idx}
                className="group p-8 rounded-[28px] bg-[#121024]/85 backdrop-blur-xl border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.35)] hover:border-white/20 hover:bg-[#15122b]/95 transition-all duration-300 flex flex-col justify-between space-y-5"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${feat.iconBg} border flex items-center justify-center transition-transform group-hover:scale-105 shadow-inner`}
                >
                  <Icon className={`w-5 h-5 ${feat.iconColor}`} />
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
