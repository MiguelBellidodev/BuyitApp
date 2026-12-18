"use client";

import React, { useState } from "react";
import {
  User,
  Phone,
  Truck,
  Store as StoreIcon,
  Ticket,
  CreditCard,
  Building,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Copy,
  ExternalLink,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { StoreType, DeliveryZoneType, DeliveryType, PaymentMethodType } from "@/types";
import { useCartStore } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";
import { validateCouponAction } from "@/actions/coupon.actions";
import { createOrderAction } from "@/actions/order.actions";
import Link from "next/link";

interface CheckoutContainerProps {
  store: StoreType;
  zones: DeliveryZoneType[];
}

export const CheckoutContainer: React.FC<CheckoutContainerProps> = ({
  store,
  zones,
}) => {
  const { items, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();

  // Paso actual (1: Datos, 2: Entrega, 3: Pago & Cupones, 4: Confirmación Final)
  const [currentStep, setCurrentStep] = useState(1);

  // Estados del Formulario
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [deliveryType, setDeliveryType] = useState<DeliveryType>("PICKUP");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryNumber, setDeliveryNumber] = useState("");
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    zones[0]?.id || ""
  );

  // Cupón
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState<{
    code: string;
    discountAmount: number;
    message: string;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Pago
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethodType>("TRANSFER");

  // Estado de envío / resultado
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<{
    orderNumber: number;
    securityCode: string;
    whatsappUrl: string;
    rawWhatsappMessage: string;
    mpInitPoint?: string | null;
  } | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  // Cálculo de envío
  const selectedZone = zones.find((z) => z.id === selectedZoneId);
  const deliveryCost =
    deliveryType === "DELIVERY" ? selectedZone?.price || 0 : 0;
  const discountTotal = couponApplied?.discountAmount || 0;
  const total = Math.max(0, subtotal + deliveryCost - discountTotal);

  // Validar cupón
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setCouponError(null);

    const res = await validateCouponAction(store.id, couponCode, subtotal);
    setCouponLoading(false);

    if (res.valid) {
      setCouponApplied({
        code: res.code || couponCode.toUpperCase(),
        discountAmount: res.discountAmount,
        message: res.message,
      });
      setCouponError(null);
    } else {
      setCouponError(res.message);
      setCouponApplied(null);
    }
  };

  // Enviar Pedido
  const handleSubmitOrder = async () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      setSubmitError("Por favor completa tu nombre y teléfono.");
      setCurrentStep(1);
      return;
    }

    if (deliveryType === "DELIVERY" && (!deliveryAddress.trim() || !deliveryNumber.trim())) {
      setSubmitError("Por favor completa la calle y número para el envío.");
      setCurrentStep(2);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const response = await createOrderAction({
      storeSlug: store.slug,
      items,
      checkout: {
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryType,
        deliveryAddress: deliveryType === "DELIVERY" ? deliveryAddress : undefined,
        deliveryNumber: deliveryType === "DELIVERY" ? deliveryNumber : undefined,
        deliveryNeighborhood:
          deliveryType === "DELIVERY" ? selectedZone?.name : undefined,
        zoneId: deliveryType === "DELIVERY" ? selectedZoneId : undefined,
        deliveryCost,
        couponCode: couponApplied?.code,
        discountTotal,
        paymentMethod,
      },
    });

    setIsSubmitting(false);

    if (response.success) {
      setCompletedOrder({
        orderNumber: response.orderNumber,
        securityCode: response.securityCode,
        whatsappUrl: response.whatsappUrl,
        rawWhatsappMessage: response.rawWhatsappMessage,
        mpInitPoint: response.mpInitPoint,
      });
      clearCart();
      setCurrentStep(4); // Pantalla de éxito
    } else {
      setSubmitError(response.error || "Ocurrió un error al procesar el pedido");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2000);
  };

  if (items.length === 0 && !completedOrder) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-3xl bg-zinc-100 flex items-center justify-center text-zinc-400 mx-auto mb-4">
          <StoreIcon className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-zinc-900">Tu carrito está vacío</h2>
        <p className="text-xs text-zinc-500 mt-2 mb-6">
          Agrega productos desde el catálogo para iniciar el checkout.
        </p>
        <Link
          href={`/${store.slug}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-buyit-dark text-white font-bold text-sm hover:bg-zinc-800 transition"
        >
          Volver a la Tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      {/* Indicador de Pasos (1: Datos -> 2: Entrega -> 3: Pago -> 4: Listo) */}
      {currentStep < 4 && (
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
            <span className={currentStep >= 1 ? "text-buyit-purple font-black" : ""}>
              1. Tus Datos
            </span>
            <span className={currentStep >= 2 ? "text-buyit-purple font-black" : ""}>
              2. Entrega
            </span>
            <span className={currentStep >= 3 ? "text-buyit-purple font-black" : ""}>
              3. Pago & Cupón
            </span>
          </div>
          <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden flex">
            <div
              className="h-full bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Alerta de Error si hubiere */}
      {submitError && (
        <div className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* ============================================================== */}
      {/* PASO 1: DATOS PERSONALES */}
      {/* ============================================================== */}
      {currentStep === 1 && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-5 border border-zinc-100 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-zinc-100">
              <User className="w-5 h-5 text-buyit-purple" />
              <h3 className="font-black text-zinc-900 text-base">
                ¿Quién realiza el pedido?
              </h3>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                Nombre y Apellido *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej: Lucía Martínez"
                className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo focus:outline-none text-sm text-zinc-900 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                Teléfono / WhatsApp *
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Ej: 11 5555 4444"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo focus:outline-none text-sm text-zinc-900 transition"
                />
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">
                Te contactaremos a este número para coordinar la entrega o confirmar el pago.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (!customerName.trim() || !customerPhone.trim()) {
                setSubmitError("Por favor completa tu nombre y teléfono");
                return;
              }
              setSubmitError(null);
              setCurrentStep(2);
            }}
            className="w-full py-4 rounded-2xl bg-buyit-dark hover:bg-zinc-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98]"
          >
            <span>Continuar a Entrega</span>
            <ArrowRight className="w-4 h-4 text-buyit-coral" />
          </button>
        </div>
      )}

      {/* ============================================================== */}
      {/* PASO 2: MÉTODO DE ENTREGA */}
      {/* ============================================================== */}
      {currentStep === 2 && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-5 border border-zinc-100 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-zinc-100">
              <Truck className="w-5 h-5 text-buyit-coral" />
              <h3 className="font-black text-zinc-900 text-base">
                Elige la forma de entrega
              </h3>
            </div>

            {/* Opciones: Retiro vs Envío */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliveryType("PICKUP")}
                className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                  deliveryType === "PICKUP"
                    ? "border-buyit-dark bg-buyit-dark text-white shadow-md"
                    : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                }`}
              >
                <StoreIcon className={`w-5 h-5 mb-2 ${deliveryType === "PICKUP" ? "text-buyit-coral" : "text-zinc-500"}`} />
                <div>
                  <p className="font-bold text-sm leading-tight">Retiro en local</p>
                  <p className={`text-[11px] mt-0.5 ${deliveryType === "PICKUP" ? "text-zinc-300" : "text-emerald-600 font-bold"}`}>
                    Sin costo ($0)
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType("DELIVERY")}
                className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                  deliveryType === "DELIVERY"
                    ? "border-buyit-dark bg-buyit-dark text-white shadow-md"
                    : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                }`}
              >
                <Truck className={`w-5 h-5 mb-2 ${deliveryType === "DELIVERY" ? "text-buyit-coral" : "text-zinc-500"}`} />
                <div>
                  <p className="font-bold text-sm leading-tight">Envío a domicilio</p>
                  <p className={`text-[11px] mt-0.5 ${deliveryType === "DELIVERY" ? "text-zinc-300" : "text-zinc-500"}`}>
                    Por moto / correo
                  </p>
                </div>
              </button>
            </div>

            {/* Si es RETIRO */}
            {deliveryType === "PICKUP" && (
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-xs text-zinc-600 space-y-1">
                <p className="font-bold text-zinc-900">📍 Dirección para retirar:</p>
                <p>{store.address || "Local comercial de la tienda"}</p>
                {store.schedule && <p className="text-zinc-500">Horarios: {store.schedule}</p>}
              </div>
            )}

            {/* Si es ENVÍO A DOMICILIO */}
            {deliveryType === "DELIVERY" && (
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                    Barrio / Zona de Envío *
                  </label>
                  <select
                    value={selectedZoneId}
                    onChange={(e) => setSelectedZoneId(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo focus:outline-none text-sm text-zinc-900 transition font-medium"
                  >
                    {zones.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name} - ${formatCurrency(z.price)} {z.estimatedDelivery ? `(${z.estimatedDelivery})` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                      Calle *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Ej: Av. Santa Fe"
                      className="w-full px-3 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                      Número *
                    </label>
                    <input
                      type="text"
                      required
                      value={deliveryNumber}
                      onChange={(e) => setDeliveryNumber(e.target.value)}
                      placeholder="Ej: 2450"
                      className="w-full px-3 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 transition"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentStep(1)}
              className="py-4 px-5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-sm transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                if (deliveryType === "DELIVERY" && (!deliveryAddress.trim() || !deliveryNumber.trim())) {
                  setSubmitError("Por favor completa la calle y número");
                  return;
                }
                setSubmitError(null);
                setCurrentStep(3);
              }}
              className="flex-1 py-4 rounded-2xl bg-buyit-dark hover:bg-zinc-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98]"
            >
              <span>Continuar a Pago</span>
              <ArrowRight className="w-4 h-4 text-buyit-coral" />
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* PASO 3: CUPÓN, MÉTODO DE PAGO Y CONFIRMACIÓN */}
      {/* ============================================================== */}
      {currentStep === 3 && (
        <div className="space-y-4 animate-fade-in">
          {/* Motor de Cupones */}
          <div className="bg-white rounded-3xl p-5 border border-zinc-100 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
              <Ticket className="w-5 h-5 text-buyit-magenta" />
              <h3 className="font-black text-zinc-900 text-base">
                ¿Tenés un cupón de descuento?
              </h3>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Ingresar código (ej: BUYIT10)"
                className="flex-1 px-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm text-zinc-900 font-bold uppercase transition"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                disabled={couponLoading || !couponCode.trim()}
                className="px-5 py-2.5 rounded-2xl bg-zinc-900 hover:bg-black text-white text-xs font-bold transition disabled:opacity-50"
              >
                {couponLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Aplicar"}
              </button>
            </div>

            {couponApplied && (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between">
                <span>{couponApplied.message}</span>
                <span className="font-black">-${formatCurrency(couponApplied.discountAmount)}</span>
              </div>
            )}

            {couponError && (
              <p className="text-xs text-red-500 font-medium">{couponError}</p>
            )}
          </div>

          {/* Método de Pago */}
          <div className="bg-white rounded-3xl p-5 border border-zinc-100 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
              <CreditCard className="w-5 h-5 text-buyit-indigo" />
              <h3 className="font-black text-zinc-900 text-base">
                Forma de Pago
              </h3>
            </div>

            {/* Opciones */}
            <div className="space-y-3">
              {/* Opción A: Transferencia Bancaria */}
              <label
                className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === "TRANSFER"
                    ? "border-buyit-indigo bg-indigo-50/40"
                    : "border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="TRANSFER"
                  checked={paymentMethod === "TRANSFER"}
                  onChange={() => setPaymentMethod("TRANSFER")}
                  className="mt-1 accent-buyit-indigo"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-zinc-700" />
                    <p className="font-bold text-sm text-zinc-900">
                      Transferencia Bancaria
                    </p>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Aboná mediante CBU, CVU o Alias bancario.
                  </p>

                  {/* Datos bancarios de la tienda */}
                  {paymentMethod === "TRANSFER" && store.bankCbu && (
                    <div className="mt-3 p-3.5 rounded-xl bg-white border border-indigo-100 text-xs text-zinc-700 space-y-1.5">
                      <p>
                        <span className="font-bold text-zinc-900">Titular:</span>{" "}
                        {store.bankAccountName || store.name}
                      </p>
                      <div className="flex items-center justify-between">
                        <span>
                          <span className="font-bold text-zinc-900">CBU/CVU:</span>{" "}
                          {store.bankCbu}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(store.bankCbu || "")}
                          className="text-[11px] font-bold text-buyit-indigo flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedBank ? "Copiado!" : "Copiar"}
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>
                          <span className="font-bold text-zinc-900">Alias:</span>{" "}
                          {store.bankAlias}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(store.bankAlias || "")}
                          className="text-[11px] font-bold text-buyit-indigo flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedBank ? "Copiado!" : "Copiar"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </label>

              {/* Opción B: Mercado Pago */}
              <label
                className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === "MERCADO_PAGO"
                    ? "border-buyit-indigo bg-indigo-50/40"
                    : "border-zinc-200 hover:bg-zinc-50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="MERCADO_PAGO"
                  checked={paymentMethod === "MERCADO_PAGO"}
                  onChange={() => setPaymentMethod("MERCADO_PAGO")}
                  className="mt-1 accent-buyit-indigo"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-sky-500 text-white font-black text-[10px]">
                      MP
                    </span>
                    <p className="font-bold text-sm text-zinc-900">
                      Pago Online (Mercado Pago / Billeteras / Tarjetas)
                    </p>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Dinero en cuenta, tarjetas de débito o crédito.
                  </p>

                  {/* AVISO INFORMATIVO OBLIGATORIO */}
                  {paymentMethod === "MERCADO_PAGO" && (
                    <div className="mt-3 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 leading-relaxed font-medium">
                      <p>
                        &ldquo;El mensaje que enviarás por WhatsApp incluye un enlace desde
                        donde podrás pagar el total del pedido. No es necesario tener
                        cuenta de Mercadopago. En caso de que tengas, también podrás
                        utilizar el dinero disponible de tu cuenta.&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* Resumen Final de Costos */}
          <div className="bg-zinc-50 rounded-3xl p-5 border border-zinc-200/80 space-y-2">
            <div className="flex justify-between text-xs text-zinc-600">
              <span>Subtotal productos:</span>
              <span className="font-bold">${formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-zinc-600">
              <span>Costo de entrega:</span>
              <span className="font-bold">
                {deliveryCost > 0 ? `$${formatCurrency(deliveryCost)}` : "Gratis ($0)"}
              </span>
            </div>
            {discountTotal > 0 && (
              <div className="flex justify-between text-xs text-emerald-600 font-bold">
                <span>Descuento aplicado:</span>
                <span>-${formatCurrency(discountTotal)}</span>
              </div>
            )}
            <div className="pt-2 border-t border-zinc-200 flex justify-between items-baseline">
              <span className="font-black text-sm text-zinc-900">Total a Pagar:</span>
              <span className="font-black text-xl text-zinc-950">
                ${formatCurrency(total)}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentStep(2)}
              className="py-4 px-5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold text-sm transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleSubmitOrder}
              disabled={isSubmitting}
              className="flex-1 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generando Pedido...</span>
                </>
              ) : (
                <>
                  <span>Confirmar y Enviar Pedido</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* PASO 4: CONFIRMACIÓN Y REDIRECCIÓN A WHATSAPP */}
      {/* ============================================================== */}
      {currentStep === 4 && completedOrder && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-100 shadow-2xl text-center space-y-6 animate-scale-up">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-black text-zinc-900">
              ¡Pedido Registrado con Éxito!
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1 max-w-sm mx-auto">
              Para completar tu compra, por favor envía el mensaje preformateado a nuestro WhatsApp.
            </p>
          </div>

          {/* Tarjeta con ID y Código Alfanumérico */}
          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 max-w-sm mx-auto space-y-1">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Identificador del Pedido
            </p>
            <p className="text-lg font-black text-zinc-900">
              Pedido #{completedOrder.orderNumber}
            </p>
            <p className="text-xs font-mono font-bold text-buyit-purple">
              Código: {completedOrder.securityCode}
            </p>
          </div>

          {/* Si eligió Mercado Pago y tiene initPoint */}
          {completedOrder.mpInitPoint && (
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100 max-w-sm mx-auto space-y-2">
              <p className="text-xs text-sky-800 font-medium">
                También podés pagar directamente tu pedido con Mercado Pago haciendo clic aquí:
              </p>
              <a
                href={completedOrder.mpInitPoint}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm transition"
              >
                Pagar con Mercado Pago
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Botón Principal para Enviar WhatsApp */}
          <div className="space-y-3 pt-2">
            <a
              href={completedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base flex items-center justify-center gap-2.5 shadow-xl hover:shadow-2xl transition active:scale-[0.98]"
            >
              <span>Abrir WhatsApp y Enviar Pedido</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <Link
              href={`/${store.slug}`}
              className="inline-block text-xs font-bold text-zinc-400 hover:text-zinc-600 transition"
            >
              Volver al inicio de la tienda
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
