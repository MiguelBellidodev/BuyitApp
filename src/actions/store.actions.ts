"use server";

import prisma from "@/lib/prisma";
import {
  MOCK_STORE,
  MOCK_CATEGORIES,
  MOCK_PRODUCTS,
  MOCK_ZONES,
  MOCK_COUPONS,
} from "@/lib/mock-data";
import { StoreType, CategoryType, ProductType, DeliveryZoneType } from "@/types";

export interface StoreFullData {
  store: StoreType;
  categories: CategoryType[];
  products: ProductType[];
  zones: DeliveryZoneType[];
}

export async function getStoreBySlug(slug: string): Promise<StoreFullData | null> {
  try {
    // 1. Intentar consultar base de datos PostgreSQL
    const store = await prisma.store.findUnique({
      where: { slug },
      include: {
        categories: {
          orderBy: { sortOrder: "asc" },
        },
        products: {
          where: { active: true },
          include: {
            variants: true,
          },
        },
        zones: {
          orderBy: { price: "asc" },
        },
      },
    });

    if (store) {
      return {
        store: {
          id: store.id,
          name: store.name,
          slug: store.slug,
          logoUrl: store.logoUrl,
          accentColor: store.accentColor,
          phone: store.phone,
          instagram: store.instagram,
          address: store.address,
          city: store.city,
          schedule: store.schedule,
          googleMapsUrl: store.googleMapsUrl,
          announcement: store.announcement,
          announcementActive: store.announcementActive,
          plan: store.plan as any,
          planStatus: store.planStatus as any,
          trialEndsAt: store.trialEndsAt,
          planExpiresAt: store.planExpiresAt,
          isActive: store.isActive,
          customDomain: store.customDomain,
          hideWatermark: store.hideWatermark,
          bankAccountName: store.bankAccountName,
          bankCbu: store.bankCbu,
          bankAlias: store.bankAlias,
          mpAccessToken: store.mpAccessToken,
          mpPublicKey: store.mpPublicKey,
          heroBannerActive: true,
          heroBannerImage: (store as any).heroBannerImage || null,
          heroBannerTitle: (store as any).heroBannerTitle || null,
          heroBannerSubtitle: (store as any).heroBannerSubtitle || null,
          heroBannerBadge: (store as any).heroBannerBadge || null,
          heroBannerCtaText: (store as any).heroBannerCtaText || null,
          heroBannerCtaLink: (store as any).heroBannerCtaLink || null,
        },
        categories: store.categories.map((c) => ({
          id: c.id,
          storeId: c.storeId,
          name: c.name,
          slug: c.slug,
          discountBadge: c.discountBadge,
          imageUrl: c.imageUrl,
          sortOrder: c.sortOrder,
        })),
        products: store.products.map((p) => ({
          id: p.id,
          storeId: p.storeId,
          categoryId: p.categoryId,
          name: p.name,
          slug: p.slug,
          description: p.description,
          price: p.price,
          compareAtPrice: p.compareAtPrice,
          images: p.images,
          stock: p.stock,
          featured: p.featured,
          active: p.active,
          variants: p.variants.map((v) => ({
            id: v.id,
            productId: v.productId,
            type: v.type,
            value: v.value,
            priceModifier: v.priceModifier,
            stock: v.stock,
          })),
        })),
        zones: store.zones.map((z) => ({
          id: z.id,
          storeId: z.storeId,
          name: z.name,
          price: z.price,
          estimatedDelivery: z.estimatedDelivery,
        })),
      };
    }
  } catch (error) {
    console.warn("⚠️ [Prisma Store] Base de datos no conectada aún. Utilizando datos demo locales.");
  }

  // 2. Si es el slug demo o DB no está disponible, retornar mock para visualización instantánea
  if (slug === MOCK_STORE.slug || slug === "demo" || !slug) {
    return {
      store: MOCK_STORE,
      categories: MOCK_CATEGORIES,
      products: MOCK_PRODUCTS,
      zones: MOCK_ZONES,
    };
  }

  return null;
}
