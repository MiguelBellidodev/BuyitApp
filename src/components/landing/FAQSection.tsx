"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "¿Cobran comisión por venta?",
    answer:
      "¡Absolutamente NO! Cobramos 0% de comisiones por venta. A diferencia de Tiendanube, Shopify o Mercado Libre que descuentan porcentajes de cada pedido, en buyit todo el dinero que facturas ingresa directamente a tu cuenta bancaria o de Mercado Pago. Solo abonas la suscripción fija de tu plan elegido.",
  },
  {
    question: "¿Necesito saber de programación o diseño?",
    answer:
      "Para nada. buyit fue creado para que puedas crear tu catálogo en menos de 2 minutos. Todo se administra mediante un panel visual ultrasencillo: subes fotos de tus productos, asignas precios y listo. Nuestro motor de diseño inteligente se encarga automáticamente de que tu tienda luzca impecable en cualquier celular.",
  },
  {
    question: "¿Cómo se conecta con Mercado Pago?",
    answer:
      "Es automático. Puedes vincular tu cuenta de Mercado Pago pegando tu Access Token en la sección de configuración. Cada vez que un cliente confirma un pedido en tu catálogo, buyit genera automáticamente un link de pago seguro (Checkout Pro) y se lo adjunta en el mensaje de WhatsApp.",
  },
  {
    question: "¿Puedo usar mi propio dominio (.com o .ar)?",
    answer:
      "Sí. Los planes Especialista y PRO incluyen soporte para dominio personalizado (por ejemplo, www.mitienda.com). Además, te proveemos el certificado de seguridad SSL (HTTPS) de forma completamente gratuita.",
  },
  {
    question: "¿El cliente necesita instalar alguna aplicación?",
    answer:
      "No. El cliente simplemente abre el enlace desde tu bio de Instagram o estado de WhatsApp en su navegador móvil (Safari, Chrome). No tiene que descargar apps pesadas ni crear contraseñas para comprar.",
  },
  {
    question: "¿Qué pasa si supero los 14 días de prueba gratis?",
    answer:
      "Durante los primeros 14 días tienes acceso completo sin costo para probar todas las funciones. No te pediremos tarjeta de crédito para comenzar. Si al terminar la prueba decides continuar, eliges el plan que mejor se adapte a tu volumen.",
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-buyit-coral" />
            <span>Respuestas Claras</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Todo lo que necesitas saber antes de dar el salto hacia WhatsApp Commerce.
          </p>
        </div>

        {/* Acordeón Interactivo con Glassmorphism */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white/[0.08] backdrop-blur-2xl border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                    : "bg-white/[0.03] backdrop-blur-xl border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white"
                >
                  <span>{faq.question}</span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-buyit-purple text-white" : "text-zinc-400"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5 pt-4 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
