"use server";

import prisma from "@/lib/prisma";
import { generateSecurityCode } from "@/lib/utils";
import { generateWhatsAppOrderMessage } from "@/lib/whatsapp";
import { createCheckoutPreference } from "@/lib/mercadopago";
import { CartItemType, CheckoutFormData, CreatedOrderResponse } from "@/types";
import { MOCK_STORE } from "@/lib/mock-data";

export interface CreateOrderInput {
  storeSlug: string;
  items: CartItemType[];
  checkout: CheckoutFormData;
}

export async function createOrderAction(
  input: CreateOrderInput
): Promise<CreatedOrderResponse> {
  try {
    const { storeSlug, items, checkout } = input;

    if (!items || items.length === 0) {
      return {
        success: false,
        orderNumber: 0,
        securityCode: "",
        whatsappUrl: "",
        rawWhatsappMessage: "",
        error: "El carrito se encuentra vacío",
      };
    }

    if (!checkout.customerName?.trim() || !checkout.customerPhone?.trim()) {
      return {
        success: false,
        orderNumber: 0,
        securityCode: "",
        whatsappUrl: "",
        rawWhatsappMessage: "",
        error: "Nombre y teléfono de WhatsApp son requeridos",
      };
    }

    // 1. Obtener la tienda
    let store = null;
    try {
      store = await prisma.store.findUnique({
        where: { slug: storeSlug },
      });
    } catch (e) {
      console.warn("⚠️ [Order Action] Prisma no conectado, usando mock store.");
    }

    const currentStore = store || MOCK_STORE;

    // 2. Calcular subtotales en el servidor
    const subtotal = items.reduce(
      (acc, item) => acc + Number(item.price) * Number(item.quantity),
      0
    );

    const deliveryCost = checkout.deliveryType === "DELIVERY" ? Number(checkout.deliveryCost || 0) : 0;
    const discountTotal = Number(checkout.discountTotal || 0);
    const finalTotal = Math.max(0, subtotal + deliveryCost - discountTotal);

    // 3. Generar número de pedido secuencial (iniciando en #551 como especificado)
    let nextOrderNumber = 551;
    try {
      const lastOrder = await prisma.order.findFirst({
        where: { storeId: currentStore.id },
        orderBy: { orderNumber: "desc" },
      });
      if (lastOrder && lastOrder.orderNumber >= 551) {
        nextOrderNumber = lastOrder.orderNumber + 1;
      }
    } catch (e) {
      // Si la DB no está disponible, generamos un número aleatorio realista
      nextOrderNumber = 551 + Math.floor(Math.random() * 20);
    }

    const securityCode = generateSecurityCode();
    const tempOrderId = `ord-${Date.now()}-${securityCode.substring(0, 4)}`;

    // 4. Si el método es Mercado Pago, generar Preference e init_point
    let mpInitPoint: string | null = null;
    let mpPreferenceId: string | null = null;

    if (checkout.paymentMethod === "MERCADO_PAGO") {
      const mpPreferenceResult = await createCheckoutPreference({
        orderId: tempOrderId,
        orderNumber: nextOrderNumber,
        securityCode,
        storeSlug: currentStore.slug,
        storeName: currentStore.name,
        customerName: checkout.customerName,
        customerPhone: checkout.customerPhone,
        items: items.map((i) => ({
          title: i.name + (i.selectedVariants ? ` (${Object.values(i.selectedVariants).join(", ")})` : ""),
          unit_price: i.price,
          quantity: i.quantity,
        })),
        deliveryCost,
        discountTotal,
        storeAccessToken: currentStore.mpAccessToken,
      });

      mpInitPoint = mpPreferenceResult.initPoint;
      mpPreferenceId = mpPreferenceResult.preferenceId;
    }

    // 5. Persistir en la base de datos PostgreSQL
    try {
      await prisma.order.create({
        data: {
          id: tempOrderId,
          storeId: currentStore.id,
          orderNumber: nextOrderNumber,
          securityCode,
          customerName: checkout.customerName,
          customerPhone: checkout.customerPhone,
          deliveryType: checkout.deliveryType,
          deliveryAddress: checkout.deliveryAddress,
          deliveryNumber: checkout.deliveryNumber,
          deliveryNeighborhood: checkout.deliveryNeighborhood,
          deliveryCost,
          subtotal,
          discountTotal,
          couponCode: checkout.couponCode,
          total: finalTotal,
          paymentMethod: checkout.paymentMethod,
          paymentStatus: "PENDING",
          mpPreferenceId,
          mpInitPoint,
          notes: checkout.notes,
          items: {
            create: items.map((i) => ({
              productId: i.productId,
              productName: i.name,
              variantSelected: i.selectedVariants
                ? Object.entries(i.selectedVariants)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(" | ")
                : null,
              observations: i.observations || null,
              unitPrice: i.price,
              quantity: i.quantity,
              total: i.price * i.quantity,
            })),
          },
        },
      });

      // Si se usó cupón, incrementar usedCount
      if (checkout.couponCode) {
        await prisma.coupon.updateMany({
          where: {
            storeId: currentStore.id,
            code: checkout.couponCode.toUpperCase(),
          },
          data: {
            usedCount: { increment: 1 },
          },
        }).catch(() => {});
      }
    } catch (dbError) {
      console.warn("⚠️ [Order DB Save] Modo demo local activo. Se genera la orden en memoria.");
    }

    // 6. Generar el mensaje exacto para WhatsApp con la plantilla oficial
    const { messageText, whatsappUrl } = generateWhatsAppOrderMessage({
      orderNumber: nextOrderNumber,
      securityCode,
      storeName: currentStore.name,
      storePhone: currentStore.phone,
      storeAddress: currentStore.address,
      date: new Date(),
      customerName: checkout.customerName,
      customerPhone: checkout.customerPhone,
      deliveryType: checkout.deliveryType,
      deliveryAddress: checkout.deliveryAddress,
      deliveryNumber: checkout.deliveryNumber,
      deliveryNeighborhood: checkout.deliveryNeighborhood,
      items: items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        unitPrice: i.price,
        total: i.price * i.quantity,
        variantSelected: i.selectedVariants
          ? Object.entries(i.selectedVariants)
              .map(([k, v]) => `${k}: ${v}`)
              .join(" | ")
          : null,
        observations: i.observations,
      })),
      paymentMethod: checkout.paymentMethod,
      total: finalTotal,
      mpInitPoint,
      bankDetails: {
        accountName: currentStore.bankAccountName,
        cbu: currentStore.bankCbu,
        alias: currentStore.bankAlias,
      },
    });

    return {
      success: true,
      orderNumber: nextOrderNumber,
      securityCode,
      mpInitPoint,
      whatsappUrl,
      rawWhatsappMessage: messageText,
    };
  } catch (err: any) {
    console.error("❌ Error creando pedido:", err);
    return {
      success: false,
      orderNumber: 0,
      securityCode: "",
      whatsappUrl: "",
      rawWhatsappMessage: "",
      error: err.message || "Error procesando el pedido",
    };
  }
}
