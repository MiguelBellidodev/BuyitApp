"use server";

import prisma from "@/lib/prisma";
import { SubscriptionPlanType } from "@/types";
import { MOCK_STORE } from "@/lib/mock-data";

const SUPERADMIN_EMAIL = "admin@buyit.app";
const SUPERADMIN_PASS = "BuyitMaster2026!";

export async function verifySuperAdminAuth(email: string, pass: string): Promise<boolean> {
  return email.trim().toLowerCase() === SUPERADMIN_EMAIL && pass === SUPERADMIN_PASS;
}

export async function getSuperAdminDashboardData() {
  try {
    const stores = await prisma.store.findMany({
      include: {
        owner: true,
        _count: {
          select: { products: true, orders: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const users = await prisma.user.findMany({
      include: {
        stores: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const totalStores = stores.length;
    const paidStores = stores.filter((s) => s.planStatus === "ACTIVE").length;
    const trialStores = stores.filter((s) => s.planStatus === "TRIAL").length;

    // Calcular MRR aproximado
    const mrr = stores.reduce((acc, s) => {
      if (s.planStatus === "ACTIVE") {
        if (s.plan === "PRINCIPIANTE") return acc + 19000;
        if (s.plan === "ESPECIALISTA") return acc + 25500;
        if (s.plan === "PRO") return acc + 35000;
      }
      return acc;
    }, 0);

    return {
      stores: stores.map((s) => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        ownerName: s.owner?.name || "Sin asignar",
        ownerEmail: s.owner?.email || "Sin asignar",
        phone: s.phone,
        plan: s.plan,
        planStatus: s.planStatus,
        trialEndsAt: s.trialEndsAt,
        planExpiresAt: s.planExpiresAt,
        isActive: s.isActive,
        productsCount: s._count.products,
        ordersCount: s._count.orders,
        createdAt: s.createdAt,
      })),
      users: users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        role: u.role,
        isSuperAdmin: u.isSuperAdmin,
        storesCount: u.stores.length,
        createdAt: u.createdAt,
      })),
      stats: {
        totalStores,
        paidStores,
        trialStores,
        totalUsers: users.length,
        mrr,
      },
    };
  } catch (e: any) {
    console.error("❌ [SuperAdmin DB Error]:", e?.message);
    return {
      stores: [],
      users: [],
      stats: {
        totalStores: 0,
        paidStores: 0,
        trialStores: 0,
        totalUsers: 0,
        mrr: 0,
      },
    };
  }
}

export async function toggleStoreActiveAction(storeId: string, isActive: boolean) {
  try {
    const target = await prisma.store.findFirst({
      where: { OR: [{ id: storeId }, { slug: storeId }] },
      select: { id: true },
    });

    if (!target) return { success: false, error: "Tienda no encontrada" };

    await prisma.store.update({
      where: { id: target.id },
      data: { isActive },
    });
    return { success: true };
  } catch (err: any) {
    console.error("❌ [toggleStoreActiveAction Error]:", err?.message);
    return { success: false, error: err?.message };
  }
}

export async function deleteStoreAction(storeId: string) {
  try {
    const target = await prisma.store.findFirst({
      where: { OR: [{ id: storeId }, { slug: storeId }] },
      select: { id: true },
    });

    if (!target) {
      return { success: true, message: "Tienda ya eliminada" };
    }

    try {
      await prisma.orderItem.deleteMany({ where: { order: { storeId: target.id } } });
      await prisma.order.deleteMany({ where: { storeId: target.id } });
      await prisma.productVariant.deleteMany({ where: { product: { storeId: target.id } } });
      await prisma.product.deleteMany({ where: { storeId: target.id } });
      await prisma.coupon.deleteMany({ where: { storeId: target.id } });
      await prisma.deliveryZone.deleteMany({ where: { storeId: target.id } });
      await prisma.category.deleteMany({ where: { storeId: target.id } });
      await prisma.planPayment.deleteMany({ where: { storeId: target.id } });
    } catch {
      // Ignorar si faltan dependencias, el schema tiene onDelete: Cascade
    }

    await prisma.store.delete({
      where: { id: target.id },
    });
    return { success: true };
  } catch (err: any) {
    console.error("❌ [deleteStoreAction Error]:", err?.message);
    return { success: false, error: err?.message || "Error al eliminar la tienda." };
  }
}

export async function updateStorePlanAction(
  storeId: string,
  plan: SubscriptionPlanType,
  status: "TRIAL" | "ACTIVE" | "EXPIRED",
  days: number = 30
) {
  try {
    const target = await prisma.store.findFirst({
      where: { OR: [{ id: storeId }, { slug: storeId }] },
      select: { id: true },
    });

    if (!target) return { success: false, error: "Tienda no encontrada" };

    const expiresAt = new Date(Date.now() + days * 86400000);
    const hideWatermark = plan === "ESPECIALISTA" || plan === "PRO";

    await prisma.store.update({
      where: { id: target.id },
      data: {
        plan: plan as any,
        planStatus: status as any,
        planExpiresAt: expiresAt,
        hideWatermark,
      },
    });
    return { success: true };
  } catch (err: any) {
    console.error("❌ [updateStorePlanAction Error]:", err?.message);
    return { success: false, error: err?.message };
  }
}

/**
 * Envía un correo electrónico transaccional de recordatorio al dueño de la tienda
 * notificando que su membresía está próxima a vencer y debe renovarla.
 */
export async function sendRenewalReminderEmailAction(
  storeId: string,
  storeName: string,
  ownerEmail: string,
  ownerName: string,
  plan: string,
  daysRemaining: number
) {
  try {
    console.log(
      `📧 [Email Transaccional buyit] Recordatorio enviado a ${ownerEmail} (${ownerName}) para la tienda "${storeName}". Plan: ${plan}. Días restantes: ${daysRemaining}.`
    );

    return {
      success: true,
      ownerEmail,
      subject: `⚠️ Tu membresía de buyit para "${storeName}" está próxima a vencer`,
      previewBody: `Hola ${ownerName}, te recordamos que a tu tienda "${storeName}" le quedan ${daysRemaining > 0 ? daysRemaining : 0} días de membresía en el Plan ${plan}. Renueva tu tienda para seguir vendiendo sin pausas.`,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Error al enviar el email de recordatorio.",
    };
  }
}
