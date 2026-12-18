import { format } from "date-fns";
import { es } from "date-fns/locale";
import { formatCurrency } from "./utils";

export interface WhatsAppOrderPayload {
  orderNumber: number;
  securityCode: string;
  storeName: string;
  storePhone: string;
  storeAddress?: string | null;
  date?: Date;
  customerName: string;
  customerPhone: string;
  deliveryType: "PICKUP" | "DELIVERY";
  deliveryAddress?: string | null;
  deliveryNumber?: string | null;
  deliveryNeighborhood?: string | null;
  items: Array<{
    name: string;
    quantity: number;
    unitPrice: number;
    total: number;
    variantSelected?: string | null;
    observations?: string | null;
  }>;
  paymentMethod: "TRANSFER" | "MERCADO_PAGO";
  total: number;
  mpInitPoint?: string | null;
  bankDetails?: {
    accountName?: string | null;
    cbu?: string | null;
    alias?: string | null;
  };
}

/**
 * Genera el mensaje formateado con la plantilla exacta y la URL de WhatsApp wa.me
 */
export function generateWhatsAppOrderMessage(payload: WhatsAppOrderPayload): {
  messageText: string;
  whatsappUrl: string;
} {
  const currentDate = payload.date || new Date();
  const formattedDate = format(currentDate, "dd/MM/yy - HH:mm", { locale: es });

  // Modalidad y Dirección
  const isPickup = payload.deliveryType === "PICKUP";
  const tipoEntrega = isPickup ? "Retiro en el local" : "Envío a domicilio";
  
  const direccionORetiro = isPickup
    ? (payload.storeAddress || "Local comercial de la tienda")
    : `${payload.deliveryAddress || "Calle sin especificar"} ${payload.deliveryNumber || ""}`.trim();

  const barrio = isPickup
    ? "No aplica (Retiro en local)"
    : (payload.deliveryNeighborhood || "A coordinar");

  // Detalle de productos
  const detalleProductos = payload.items
    .map((item) => {
      let line = `• ${item.quantity}x ${item.name}`;
      if (item.variantSelected) {
        line += ` [${item.variantSelected}]`;
      }
      line += ` - $${formatCurrency(item.total)}`;
      if (item.observations && item.observations.trim().length > 0) {
        line += `\n  ↳ _Obs: "${item.observations.trim()}"_`;
      }
      return line;
    })
    .join("\n");

  // Información de Pago y Link si aplica
  let metodoPagoText = "Transferencia bancaria";
  let linkPagoSiAplica = "";

  if (payload.paymentMethod === "MERCADO_PAGO") {
    metodoPagoText = "Pago Online (Mercado Pago / Billeteras / Tarjetas)";
    if (payload.mpInitPoint) {
      linkPagoSiAplica = `🔗 *Enlace de Pago Seguro (Mercado Pago):*\n${payload.mpInitPoint}\n\n_(Podés abonar con dinero en cuenta, débito o crédito sin costo extra)_`;
    } else {
      linkPagoSiAplica = `🔗 *Enlace de Pago:* Se enviará a la brevedad por el vendedor.`;
    }
  } else {
    metodoPagoText = "Transferencia bancaria (CBU / Alias)";
    if (payload.bankDetails && (payload.bankDetails.cbu || payload.bankDetails.alias)) {
      linkPagoSiAplica = `🏦 *Datos para la transferencia:*\n• *Titular:* ${payload.bankDetails.accountName || "La Tienda"}\n• *CBU/CVU:* ${payload.bankDetails.cbu || "-"}\n• *Alias:* ${payload.bankDetails.alias || "-"}`;
    }
  }

  // Plantilla oficial solicitada
  const messageText = `🛍️ *¡Hola! Quiero realizar el siguiente pedido.*

━━━━━━━━━━━━━━━━━━
📋 *RESUMEN DE MI PEDIDO*

🆔 *Pedido:* #${payload.orderNumber}
🔐 *Código:* ${payload.securityCode}
🏪 *Tienda:* ${payload.storeName}
📅 *Fecha:* ${formattedDate} hs

━━━━━━━━━━━━━━━━━━
👤 *DATOS DEL CLIENTE*

*Nombre:* ${payload.customerName}
*Teléfono:* ${payload.customerPhone}

━━━━━━━━━━━━━━━━━━
📦 *ENTREGA*

🚚 *Modalidad:* ${tipoEntrega}
📍 *Dirección / Retiro:* ${direccionORetiro}
🏘️ *Barrio:* ${barrio}

━━━━━━━━━━━━━━━━━━
🛒 *DETALLE DE PRODUCTOS*

${detalleProductos}

━━━━━━━━━━━━━━━━━━
💳 *INFORMACIÓN DE PAGO*

*Medio de pago:* ${metodoPagoText}

💰 *TOTAL A PAGAR*
*$${formatCurrency(payload.total)}*

${linkPagoSiAplica}

━━━━━━━━━━━━━━━━━━

✅ *¡Quedo a la espera de la confirmación de mi pedido!*

¡Muchas gracias!`;

  // Sanitizar teléfono (solo dígitos)
  const cleanPhone = payload.storePhone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;

  return {
    messageText,
    whatsappUrl,
  };
}
