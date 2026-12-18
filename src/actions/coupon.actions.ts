"use server";

import prisma from "@/lib/prisma";
import { MOCK_COUPONS } from "@/lib/mock-data";

export interface ValidateCouponResult {
  valid: boolean;
  code?: string;
  discountType?: "PERCENTAGE" | "FIXED";
  discountValue?: number;
  discountAmount: number;
  message: string;
}

export async function validateCouponAction(
  storeId: string,
  code: string,
  subtotal: number
): Promise<ValidateCouponResult> {
  const cleanCode = code.trim().toUpperCase();

  if (!cleanCode) {
    return { valid: false, discountAmount: 0, message: "Ingresa un código de cupón" };
  }

  try {
    const coupon = await prisma.coupon.findFirst({
      where: {
        storeId,
        code: cleanCode,
        isActive: true,
      },
    });

    if (coupon) {
      // 1. Validar expiración
      if (coupon.validUntil && new Date(coupon.validUntil) < new Date()) {
        return { valid: false, discountAmount: 0, message: "Este cupón ya ha vencido" };
      }

      // 2. Validar límite de usos
      if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
        return { valid: false, discountAmount: 0, message: "Este cupón alcanzó el límite de usos permitidos" };
      }

      // 3. Validar compra mínima
      if (coupon.minPurchase > 0 && subtotal < coupon.minPurchase) {
        return {
          valid: false,
          discountAmount: 0,
          message: `El cupón requiere una compra mínima de $${coupon.minPurchase}`,
        };
      }

      // 4. Calcular descuento
      let discountAmount = 0;
      if (coupon.discountType === "PERCENTAGE") {
        discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
      } else {
        discountAmount = Math.min(coupon.discountValue, subtotal);
      }

      return {
        valid: true,
        code: coupon.code,
        discountType: coupon.discountType as "PERCENTAGE" | "FIXED",
        discountValue: coupon.discountValue,
        discountAmount,
        message: `¡Cupón aplicado! Descuento de $${discountAmount}`,
      };
    }
  } catch (err) {
    console.warn("⚠️ [Prisma Coupon] Consultando catálogo mock.");
  }

  // Fallback con mock coupons para demo
  const mockCoupon = MOCK_COUPONS.find(
    (c) => c.code.toUpperCase() === cleanCode && c.isActive
  );

  if (mockCoupon) {
    if (mockCoupon.minPurchase > 0 && subtotal < mockCoupon.minPurchase) {
      return {
        valid: false,
        discountAmount: 0,
        message: `El cupón requiere una compra mínima de $${mockCoupon.minPurchase}`,
      };
    }

    let discountAmount = 0;
    if (mockCoupon.discountType === "PERCENTAGE") {
      discountAmount = Math.round((subtotal * mockCoupon.discountValue) / 100);
    } else {
      discountAmount = Math.min(mockCoupon.discountValue, subtotal);
    }

    return {
      valid: true,
      code: mockCoupon.code,
      discountType: mockCoupon.discountType,
      discountValue: mockCoupon.discountValue,
      discountAmount,
      message: `¡Cupón aplicado! Descuento de $${discountAmount}`,
    };
  }

  return {
    valid: false,
    discountAmount: 0,
    message: "El cupón ingresado no es válido o no existe",
  };
}
