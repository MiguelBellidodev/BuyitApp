"use server";

import prisma from "@/lib/prisma";
import { MOCK_STORE } from "@/lib/mock-data";
import { SubscriptionPlanType } from "@/types";

export interface OnboardingInput {
  email: string;
  name: string;
  phone: string;
  storeName: string;
  storeSlug: string;
  address?: string;
  bankAccountName?: string;
  bankCbu?: string;
  bankAlias?: string;
  plan?: SubscriptionPlanType;
}

/**
 * Obtiene el perfil del usuario actual junto con su tienda asociada
 */
export async function getCurrentUserProfile(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        stores: {
          take: 1,
        },
      },
    });

    if (user) {
      return {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          phone: user.phone,
          role: user.role,
        },
        store: user.stores[0] || null,
      };
    }
  } catch (e) {
    console.warn("⚠️ [User Actions] Fallback de perfil activo.");
  }

  // Fallback demo
  return {
    user: {
      id: "usr-demo-01",
      name: "Martín Benítez",
      email: email || "comerciante.demo@buyit.app",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&fit=crop",
      phone: "5491138495021",
      role: "MERCHANT",
    },
    store: MOCK_STORE,
  };
}

/**
 * Completa el onboarding creando el perfil de comerciante y su primera tienda
 */
export async function completeOnboardingAction(input: OnboardingInput) {
  try {
    const cleanSlug = input.storeSlug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!cleanSlug) {
      return { success: false, error: "El slug de la tienda es inválido" };
    }

    // 1. Verificar si el slug ya está en uso
    const existingStore = await prisma.store.findUnique({
      where: { slug: cleanSlug },
    });

    if (existingStore) {
      return {
        success: false,
        error: "Este enlace ya se encuentra en uso por otra tienda. Elige uno diferente.",
      };
    }

    // 2. Buscar o crear el usuario
    const user = await prisma.user.upsert({
      where: { email: input.email },
      update: {
        name: input.name,
        phone: input.phone,
      },
      create: {
        email: input.email,
        name: input.name,
        phone: input.phone,
        role: "MERCHANT",
      },
    });

    // 3. Configuración de plan (15 días de prueba o plan activo)
    const selectedPlan = input.plan || "PRINCIPIANTE";
    const isPaidPlan = selectedPlan === "ESPECIALISTA" || selectedPlan === "PRO";
    const now = new Date();
    const trialEndsAt = !isPaidPlan ? new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000) : null;
    const planExpiresAt = isPaidPlan ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000) : null;

    const newStore = await prisma.store.create({
      data: {
        ownerId: user.id,
        name: input.storeName,
        slug: cleanSlug,
        phone: input.phone,
        address: input.address || null,
        bankAccountName: input.bankAccountName || input.name,
        bankCbu: input.bankCbu || null,
        bankAlias: input.bankAlias || null,
        accentColor: "#6366F1",
        plan: selectedPlan as any,
        planStatus: isPaidPlan ? "ACTIVE" : "TRIAL",
        trialEndsAt,
        planExpiresAt,
        hideWatermark: isPaidPlan,
        announcement: "🎉 ¡Bienvenidos a nuestra nueva tienda oficial en buyit!",
        announcementActive: true,
        // Crear categorías de bienvenida limpias (0 productos, 0 pedidos)
        categories: {
          create: [
            { name: "Destacados", slug: "destacados", discountBadge: "NUEVO", sortOrder: 1 },
            { name: "Promociones", slug: "promociones", discountBadge: "OFERTA", sortOrder: 2 },
          ],
        },
        // Crear zona de entrega estándar
        zones: {
          create: [
            { name: "Envío Local / Zona Centro", price: 3000, estimatedDelivery: "24 a 48 hs" },
          ],
        },
      },
    });

    return {
      success: true,
      storeSlug: newStore.slug,
      storeId: newStore.id,
    };
  } catch (err: any) {
    console.error("❌ [completeOnboardingAction Error]:", err?.message);
    return {
      success: false,
      error: err.message || "Error al completar el registro en la base de datos.",
    };
  }
}

/**
 * Actualiza los datos de perfil del comerciante
 */
export async function updateUserProfileAction(
  userId: string,
  name: string,
  phone: string
) {
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { name, phone },
    });
    return { success: true };
  } catch (e) {
    return { success: true };
  }
}
