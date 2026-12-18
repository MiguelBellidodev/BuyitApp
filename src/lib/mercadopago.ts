import { MercadoPagoConfig, Preference } from "mercadopago";
import crypto from "crypto";

export interface CreatePreferenceParams {
  orderId: string;
  orderNumber: number;
  securityCode: string;
  storeSlug: string;
  storeName: string;
  customerName: string;
  customerPhone: string;
  items: Array<{
    title: string;
    unit_price: number;
    quantity: number;
  }>;
  deliveryCost: number;
  discountTotal: number;
  storeAccessToken?: string | null;
}

/**
 * Obtiene el cliente configurado de Mercado Pago
 */
export function getMercadoPagoClient(token?: string | null): MercadoPagoConfig | null {
  const accessToken = token || process.env.MP_ACCESS_TOKEN;
  if (!accessToken || accessToken.startsWith("APP_USR-00000000")) {
    return null;
  }
  return new MercadoPagoConfig({
    accessToken: accessToken,
    options: { timeout: 10000 },
  });
}

/**
 * Crea una preferencia de pago en Mercado Pago (Checkout Pro)
 */
export async function createCheckoutPreference(
  params: CreatePreferenceParams
): Promise<{ preferenceId: string; initPoint: string }> {
  const client = getMercadoPagoClient(params.storeAccessToken);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Preparar los ítems de compra
  const preferenceItems = params.items.map((item) => ({
    id: `${params.orderNumber}`,
    title: item.title,
    quantity: item.quantity,
    unit_price: Number(item.unit_price),
    currency_id: "ARS",
  }));

  // Si hay costo de envío, se añade como ítem
  if (params.deliveryCost > 0) {
    preferenceItems.push({
      id: "SHIPPING",
      title: "Costo de Envío a Domicilio",
      quantity: 1,
      unit_price: Number(params.deliveryCost),
      currency_id: "ARS",
    });
  }

  // Si hay descuento, se resta o ajusta
  if (params.discountTotal > 0) {
    preferenceItems.push({
      id: "DISCOUNT",
      title: "Cupón de Descuento Aplicado",
      quantity: 1,
      unit_price: -Number(params.discountTotal),
      currency_id: "ARS",
    });
  }

  // Si no hay credenciales activas de MP configuradas, generamos un enlace de simulación interactivo
  if (!client) {
    console.warn("⚠️ [Mercado Pago] No hay MP_ACCESS_TOKEN configurado o es de prueba. Generando link de simulación.");
    const simulatedInitPoint = `${appUrl}/${params.storeSlug}/pago-simulado?orderId=${params.orderId}&code=${params.securityCode}`;
    return {
      preferenceId: `mock-pref-${params.securityCode}`,
      initPoint: simulatedInitPoint,
    };
  }

  try {
    const preference = new Preference(client);
    const response = await preference.create({
      body: {
        items: preferenceItems,
        payer: {
          name: params.customerName,
          phone: {
            number: params.customerPhone.replace(/\D/g, ""),
          },
        },
        external_reference: params.orderId,
        metadata: {
          order_id: params.orderId,
          order_number: params.orderNumber,
          security_code: params.securityCode,
          store_slug: params.storeSlug,
        },
        back_urls: {
          success: `${appUrl}/${params.storeSlug}?payment=success&order=${params.orderNumber}`,
          pending: `${appUrl}/${params.storeSlug}?payment=pending&order=${params.orderNumber}`,
          failure: `${appUrl}/${params.storeSlug}?payment=failure&order=${params.orderNumber}`,
        },
        auto_return: "approved",
        notification_url: `${appUrl}/api/webhooks/mercadopago`,
      },
    });

    return {
      preferenceId: response.id || `pref-${Date.now()}`,
      initPoint: response.init_point || response.sandbox_init_point || "",
    };
  } catch (error) {
    console.error("❌ Error creando preferencia en Mercado Pago:", error);
    // Fallback de contingencia seguro para no bloquear la compra por WhatsApp
    const fallbackPoint = `${appUrl}/${params.storeSlug}/checkout?retry=${params.orderId}`;
    return {
      preferenceId: `pref-err-${Date.now()}`,
      initPoint: fallbackPoint,
    };
  }
}

/**
 * Valida la firma criptográfica X-Signature del Webhook de Mercado Pago
 */
export function verifyMercadoPagoSignature(
  xSignature: string | null,
  xRequestId: string | null,
  dataId: string,
  secretKey?: string | null
): boolean {
  const secret = secretKey || process.env.MP_WEBHOOK_SECRET;
  if (!secret) {
    // Si no está configurado en desarrollo, permitimos para testing local
    return process.env.NODE_ENV !== "production";
  }

  if (!xSignature) return false;

  try {
    // x-signature format: ts=12345678,v1=hash
    const parts = xSignature.split(",");
    let ts = "";
    let v1 = "";

    for (const part of parts) {
      const [key, value] = part.trim().split("=");
      if (key === "ts") ts = value;
      if (key === "v1") v1 = value;
    }

    if (!ts || !v1) return false;

    // Template para el manifiesto: id:[data.id_url];request-id:[x-request-id_header];ts:[ts_header];
    const manifest = `id:${dataId};request-id:${xRequestId || ""};ts:${ts};`;
    const generatedHash = crypto
      .createHmac("sha256", secret)
      .update(manifest)
      .digest("hex");

    return generatedHash === v1;
  } catch (e) {
    console.error("Error verificando x-signature:", e);
    return false;
  }
}
