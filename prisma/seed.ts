import { PrismaClient } from "@prisma/client";
import { MOCK_STORE, MOCK_CATEGORIES, MOCK_PRODUCTS, MOCK_ZONES, MOCK_COUPONS } from "../src/lib/mock-data";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed para buyit...");

  // 0. Upsert Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: "MFB.Bellido@gmail.com" },
    update: {
      name: "Miguel Bellido",
      phone: "5491138495021",
      role: "ADMIN",
      isSuperAdmin: true,
    },
    create: {
      email: "MFB.Bellido@gmail.com",
      name: "Miguel Bellido",
      phone: "5491138495021",
      role: "ADMIN",
      isSuperAdmin: true,
    },
  });

  // 1. Upsert Store
  const store = await prisma.store.upsert({
    where: { slug: MOCK_STORE.slug },
    update: {
      ownerId: adminUser.id,
      name: MOCK_STORE.name,
      phone: MOCK_STORE.phone,
      instagram: MOCK_STORE.instagram,
      address: MOCK_STORE.address,
      city: MOCK_STORE.city,
      schedule: MOCK_STORE.schedule,
      announcement: MOCK_STORE.announcement,
      bankAccountName: MOCK_STORE.bankAccountName,
      bankCbu: MOCK_STORE.bankCbu,
      bankAlias: MOCK_STORE.bankAlias,
      plan: "ESPECIALISTA",
      planStatus: "ACTIVE",
      planExpiresAt: new Date("2027-12-31"),
      hideWatermark: true,
      heroBannerActive: true,
      heroBannerTitle: "COLECCIÓN STREETWEAR 2026",
      heroBannerSubtitle: "Prendas oversize exclusivas, calidad premium y envíos express.",
      heroBannerBadge: "NUEVA TEMPORADA",
      heroBannerCtaText: "Ver Catálogo",
      heroBannerCtaLink: "#catalogo",
    },
    create: {
      id: MOCK_STORE.id,
      ownerId: adminUser.id,
      name: MOCK_STORE.name,
      slug: MOCK_STORE.slug,
      accentColor: MOCK_STORE.accentColor,
      phone: MOCK_STORE.phone,
      instagram: MOCK_STORE.instagram,
      address: MOCK_STORE.address,
      city: MOCK_STORE.city,
      schedule: MOCK_STORE.schedule,
      announcement: MOCK_STORE.announcement,
      bankAccountName: MOCK_STORE.bankAccountName,
      bankCbu: MOCK_STORE.bankCbu,
      bankAlias: MOCK_STORE.bankAlias,
      plan: "ESPECIALISTA",
      planStatus: "ACTIVE",
      planExpiresAt: new Date("2027-12-31"),
      hideWatermark: true,
      heroBannerActive: true,
      heroBannerTitle: "COLECCIÓN STREETWEAR 2026",
      heroBannerSubtitle: "Prendas oversize exclusivas, calidad premium y envíos express.",
      heroBannerBadge: "NUEVA TEMPORADA",
      heroBannerCtaText: "Ver Catálogo",
      heroBannerCtaLink: "#catalogo",
    },
  });

  console.log(`✅ Tienda creada/actualizada: ${store.name} (${store.slug})`);

  // 2. Categories
  for (const cat of MOCK_CATEGORIES) {
    await prisma.category.upsert({
      where: {
        storeId_slug: {
          storeId: store.id,
          slug: cat.slug,
        },
      },
      update: {
        name: cat.name,
        discountBadge: cat.discountBadge,
        imageUrl: cat.imageUrl,
        sortOrder: cat.sortOrder,
      },
      create: {
        id: cat.id,
        storeId: store.id,
        name: cat.name,
        slug: cat.slug,
        discountBadge: cat.discountBadge,
        imageUrl: cat.imageUrl,
        sortOrder: cat.sortOrder,
      },
    });
  }
  console.log(`✅ ${MOCK_CATEGORIES.length} categorías sincronizadas.`);

  // 3. Products & Variants
  for (const prod of MOCK_PRODUCTS) {
    const createdProd = await prisma.product.upsert({
      where: {
        storeId_slug: {
          storeId: store.id,
          slug: prod.slug,
        },
      },
      update: {
        name: prod.name,
        description: prod.description,
        price: prod.price,
        compareAtPrice: prod.compareAtPrice,
        images: prod.images,
        stock: prod.stock,
        featured: prod.featured,
        categoryId: prod.categoryId,
      },
      create: {
        id: prod.id,
        storeId: store.id,
        categoryId: prod.categoryId,
        name: prod.name,
        slug: prod.slug,
        description: prod.description,
        price: prod.price,
        compareAtPrice: prod.compareAtPrice,
        images: prod.images,
        stock: prod.stock,
        featured: prod.featured,
      },
    });

    if (prod.variants && prod.variants.length > 0) {
      await prisma.productVariant.deleteMany({
        where: { productId: createdProd.id },
      });

      for (const v of prod.variants) {
        await prisma.productVariant.create({
          data: {
            id: v.id,
            productId: createdProd.id,
            type: v.type,
            value: v.value,
            priceModifier: v.priceModifier,
            stock: v.stock,
          },
        });
      }
    }
  }
  console.log(`✅ ${MOCK_PRODUCTS.length} productos y sus variantes sincronizados.`);

  // 4. Delivery Zones
  for (const zone of MOCK_ZONES) {
    await prisma.deliveryZone.create({
      data: {
        id: zone.id,
        storeId: store.id,
        name: zone.name,
        price: zone.price,
        estimatedDelivery: zone.estimatedDelivery,
      },
    }).catch(() => {});
  }
  console.log(`✅ Zonas de envío sincronizadas.`);

  // 5. Coupons
  for (const coup of MOCK_COUPONS) {
    await prisma.coupon.upsert({
      where: {
        storeId_code: {
          storeId: store.id,
          code: coup.code,
        },
      },
      update: {
        discountType: coup.discountType,
        discountValue: coup.discountValue,
        minPurchase: coup.minPurchase,
      },
      create: {
        id: coup.id,
        storeId: store.id,
        code: coup.code,
        discountType: coup.discountType,
        discountValue: coup.discountValue,
        minPurchase: coup.minPurchase,
      },
    });
  }
  console.log(`✅ Cupones de descuento sincronizados.`);

  console.log("🎉 Seed completado con éxito para buyit!");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
