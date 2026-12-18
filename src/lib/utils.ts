import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formatea valores numéricos a formato de moneda (es-AR)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Genera un código de seguridad alfanumérico único para el pedido (ej: ZZ52-UKJ9-D7TR)
 */
export function generateSecurityCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin caracteres ambiguos como O, 0, 1, I
  const segment = (len: number) => {
    let res = "";
    for (let i = 0; i < len; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return res;
  };
  return `${segment(4)}-${segment(4)}-${segment(4)}`;
}

/**
 * Genera una clave única para ítems del carrito según sus variantes y observaciones
 */
export function generateCartItemKey(
  productId: string,
  selectedVariants: Record<string, string>,
  observations?: string
): string {
  const sortedVariants = Object.keys(selectedVariants)
    .sort()
    .map((k) => `${k}:${selectedVariants[k]}`)
    .join("|");
  return `${productId}__${sortedVariants}__${(observations || "").trim()}`;
}
