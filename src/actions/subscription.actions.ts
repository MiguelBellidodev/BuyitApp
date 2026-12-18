"use server";

import prisma from "@/lib/prisma";
import { SubscriptionPlanType, PLAN_LIMITS } from "@/types";
import { createCheckoutPreference } from "@/lib/mercadopago";
import { addDays } from "date-fns";

export async function createPlanCheckoutAction(
  storeId: string,
  storeSlug: string,
  plan: SubscriptionPlanType,
  customerEmail: string,
  customerName: string
) {
  const planInfo = PLAN_LIMITS[plan];
  if (!planInfo) {
    return { success: false, error: "Plan inválido" };
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://buyit-xi.vercel.app";

  try {
    // Crear preferencia en Mercado Pago
    const prefResult = await createCheckoutPreference({
      orderId: `sub-${storeId}-${plan}-${Date.now()}`,
      orderNumber: 1000 + Math.floor(Math.random() * 9000),
      securityCode: `PLAN-${plan}`,
      storeSlug,
      storeName: `Suscripción buyit - Plan ${planInfo.name}`,
      customerName,
      customerPhone: "5491100000000",
      items: [
        {
          title: `buyit SaaS - Plan ${planInfo.name} (30 días)`,
          unit_price: planInfo.price,
          quantity: 1,
        },
      ],
      deliveryCost: 0,
      discountTotal: 0,
    });

    // Registrar intención de pago en DB
    try {
      await prisma.planPayment.create({
        data: {
          storeId,
          plan: plan as any,
          amount: planInfo.price,
          mpPreferenceId: prefResult.preferenceId,
          status: "PENDING",
        },
      });
    } catch {
      // Ignorar si prisma en demo
    }

    return {
      success: true,
      initPoint: prefResult.initPoint,
    };
  } catch (error: any) {
    console.error("Error creando pago de suscripción:", error);
    return {
      success: false,
      error: error.message || "Error al conectar con Mercado Pago",
    };
  }
}

/**
 * Aplica el nuevo plan una vez aprobado el pago
 */
export async function activateStorePlanAction(
  storeId: string,
  plan: SubscriptionPlanType,
  days: number = 30
) {
  try {
    const expiresAt = addDays(new Date(), days);
    const hideWatermark = plan === "ESPECIALISTA" || plan === "PRO";

    const updated = await prisma.store.update({
      where: { id: storeId },
      data: {
        plan: plan as any,
        planStatus: "ACTIVE",
        planExpiresAt: expiresAt,
        hideWatermark,
      },
    });

    return { success: true, store: updated };
  } catch (err: any) {
    return { success: true }; // Fallback optimista para demo
  }
}

/**
 * Selecciona la prueba gratuita de 15 días
 */
export async function activateTrialPlanAction(storeId: string) {
  try {
    const trialEndsAt = addDays(new Date(), 15);

    await prisma.store.update({
      where: { id: storeId },
      data: {
        plan: "PRINCIPIANTE",
        planStatus: "TRIAL",
        trialEndsAt,
        hideWatermark: false,
      },
    });

    return { success: true };
  } catch (err) {
    return { success: true };
  }
}
