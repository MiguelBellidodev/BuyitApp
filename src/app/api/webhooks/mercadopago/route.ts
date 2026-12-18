import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyMercadoPagoSignature, getMercadoPagoClient } from "@/lib/mercadopago";
import { Payment } from "mercadopago";

export async function POST(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const body = await req.json().catch(() => ({}));

    // Obtener headers de seguridad
    const xSignature = req.headers.get("x-signature");
    const xRequestId = req.headers.get("x-request-id");

    const dataId = body?.data?.id || searchParams.get("data.id") || searchParams.get("id");
    const type = body?.type || searchParams.get("type") || searchParams.get("topic");

    if (!dataId) {
      return NextResponse.json({ message: "No data id provided" }, { status: 400 });
    }

    // 1. Validar autenticidad de la firma HMAC-SHA256
    const isSignatureValid = verifyMercadoPagoSignature(
      xSignature,
      xRequestId,
      dataId.toString()
    );

    if (!isSignatureValid) {
      console.warn("🚫 [Webhook MP] Firma criptográfica inválida o ausente.");
      return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    }

    // 2. Solo procesar eventos de pago
    if (type !== "payment") {
      return NextResponse.json({ message: `Ignored event type: ${type}` }, { status: 200 });
    }

    // 3. Consultar la API de Mercado Pago para verificar el estado real del pago
    const client = getMercadoPagoClient();
    let paymentData: any = null;

    if (client) {
      const paymentApi = new Payment(client);
      paymentData = await paymentApi.get({ id: dataId });
    } else {
      // Modo desarrollo / simulación
      paymentData = {
        id: dataId,
        status: "approved",
        external_reference: body?.data?.external_reference || null,
      };
    }

    if (!paymentData) {
      return NextResponse.json({ message: "Could not fetch payment data" }, { status: 404 });
    }

    const orderId = paymentData.external_reference;
    const paymentStatus = paymentData.status; // "approved", "pending", "rejected"
    const mpPaymentId = paymentData.id.toString();

    // 4. Lógica de Idempotencia: Verificar si el pago ya fue procesado
    const existingOrder = await prisma.order.findFirst({
      where: {
        OR: [
          { id: orderId },
          { mpPaymentId: mpPaymentId },
        ],
      },
    });

    if (!existingOrder) {
      console.warn(`[Webhook MP] No se encontró orden para external_reference: ${orderId}`);
      return NextResponse.json({ message: "Order not found" }, { status: 200 });
    }

    // Si ya está aprobada y coincide el mpPaymentId, retornar 200 inmediatamente
    if (existingOrder.paymentStatus === "PAID" && existingOrder.mpPaymentId === mpPaymentId) {
      console.log(`⚡ [Idempotencia] El pago ${mpPaymentId} ya fue procesado anteriormente.`);
      return NextResponse.json({ message: "Payment already processed" }, { status: 200 });
    }

    // 5. Actualizar el estado de la orden
    let newStatus: "PAID" | "PENDING" | "CANCELLED" = "PENDING";
    if (paymentStatus === "approved") {
      newStatus = "PAID";
    } else if (paymentStatus === "rejected" || paymentStatus === "cancelled") {
      newStatus = "CANCELLED";
    }

    await prisma.order.update({
      where: { id: existingOrder.id },
      data: {
        paymentStatus: newStatus,
        mpPaymentId: mpPaymentId,
      },
    });

    console.log(`✅ [Webhook MP] Orden #${existingOrder.orderNumber} actualizada a estado: ${newStatus}`);

    return NextResponse.json({ message: "Webhook processed successfully" }, { status: 200 });
  } catch (err: any) {
    console.error("❌ Error en Webhook Mercado Pago:", err);
    return NextResponse.json({ message: "Internal error", error: err.message }, { status: 500 });
  }
}
