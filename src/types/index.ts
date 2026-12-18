export type DeliveryType = "PICKUP" | "DELIVERY";
export type PaymentMethodType = "TRANSFER" | "MERCADO_PAGO";
export type PaymentStatus = "PENDING" | "APPROVED" | "REJECTED";
export type SubscriptionPlanType = "PRINCIPIANTE" | "ESPECIALISTA" | "PRO";
export type PlanStatusType = "TRIAL" | "ACTIVE" | "EXPIRED" | "CANCELLED";

export interface StoreType {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  accentColor: string;
  phone: string;
  instagram?: string | null;
  address?: string | null;
  city?: string | null;
  schedule?: string | null;
  googleMapsUrl?: string | null;
  announcement?: string | null;
  announcementActive: boolean;
  
  // Planes y Límites
  plan: SubscriptionPlanType;
  planStatus: PlanStatusType;
  trialEndsAt?: string | Date | null;
  planExpiresAt?: string | Date | null;
  isActive: boolean;
  customDomain?: string | null;
  hideWatermark: boolean;

  // Banner Publicitario Hero (Exclusivo Especialista & PRO)
  heroBannerActive?: boolean;
  heroBannerImage?: string | null;
  heroBannerTitle?: string | null;
  heroBannerSubtitle?: string | null;
  heroBannerBadge?: string | null;
  heroBannerCtaText?: string | null;
  heroBannerCtaLink?: string | null;

  // Bancarios
  bankAccountName?: string | null;
  bankCbu?: string | null;
  bankAlias?: string | null;
  mpAccessToken?: string | null;
  mpPublicKey?: string | null;
}

export interface ProductVariantType {
  id: string;
  productId: string;
  type: string;
  value: string;
  priceModifier: number;
  stock: number;
}

export interface ProductType {
  id: string;
  storeId: string;
  categoryId: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  compareAtPrice?: number | null;
  images: string[];
  stock: number;
  featured: boolean;
  active: boolean;
  variants?: ProductVariantType[];
}

export interface CategoryType {
  id: string;
  storeId: string;
  name: string;
  slug: string;
  discountBadge?: string | null;
  imageUrl?: string | null; // Foto descriptiva de la categoría
  sortOrder: number;
  products?: ProductType[];
}

export interface DeliveryZoneType {
  id: string;
  storeId: string;
  name: string;
  price: number;
  estimatedDelivery?: string | null;
}

export interface CouponType {
  id: string;
  storeId: string;
  code: string;
  discountType: "PERCENTAGE" | "FIXED";
  discountValue: number;
  minPurchase: number;
  validUntil?: Date | string | null;
  isActive: boolean;
}

export interface CartItemType {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selectedVariants: Record<string, string>;
  observations?: string;
  itemKey: string;
}

export interface CheckoutFormData {
  customerName: string;
  customerPhone: string;
  deliveryType: DeliveryType;
  deliveryAddress?: string;
  deliveryNumber?: string;
  deliveryNeighborhood?: string;
  zoneId?: string;
  deliveryCost: number;
  couponCode?: string;
  discountTotal: number;
  paymentMethod: PaymentMethodType;
  notes?: string;
}

export interface CreatedOrderResponse {
  success: boolean;
  orderNumber: number;
  securityCode: string;
  mpInitPoint?: string | null;
  whatsappUrl: string;
  rawWhatsappMessage: string;
  error?: string;
}

// Configuración de Límites por Plan (Exacto a la Imagen Oficial)
export const PLAN_LIMITS = {
  PRINCIPIANTE: {
    name: "PRINCIPIANTE",
    price: 19000,
    maxProducts: 50,
    maxCoupons: 1,
    hasMercadoPago: true,
    hasShippingZones: true,
    hasKanban: true,
    hasCustomDomain: false,
    hideWatermark: false,
    hasAdvancedMetrics: false,
    hasHeroBanner: false,
    supportLevel: "Comunitario",
  },
  ESPECIALISTA: {
    name: "ESPECIALISTA",
    price: 25500,
    maxProducts: 250,
    maxCoupons: 10,
    hasMercadoPago: true,
    hasShippingZones: true,
    hasKanban: true,
    hasCustomDomain: true,
    hideWatermark: true,
    hasAdvancedMetrics: true,
    hasHeroBanner: true,
    supportLevel: "Soporte Estándar",
  },
  PRO: {
    name: "PRO",
    price: 35000,
    maxProducts: Infinity,
    maxCoupons: Infinity,
    hasMercadoPago: true,
    hasShippingZones: true,
    hasKanban: true,
    hasCustomDomain: true,
    hideWatermark: true,
    hasAdvancedMetrics: true,
    hasHeroBanner: true,
    supportLevel: "Soporte VIP Prioritario 24/7",
  },
};
