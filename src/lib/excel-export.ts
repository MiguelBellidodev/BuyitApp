/**
 * Generador de reportes Excel / CSV para el Backoffice de Comerciantes buyit
 * Incluye UTF-8 BOM para apertura nativa y correcta en Microsoft Excel (soporte de tildes y caracteres en español).
 */

export interface ExportableOrder {
  id: string;
  orderNumber: number;
  securityCode: string;
  customerName: string;
  customerPhone: string;
  total: number;
  deliveryType: "PICKUP" | "DELIVERY";
  paymentMethod: "TRANSFER" | "MERCADO_PAGO";
  paymentStatus: "PENDING" | "PAID" | "IN_PREPARATION" | "DELIVERED" | "CANCELLED";
  createdAt: string;
  itemsCount: number;
  itemsSummary: string;
  address?: string;
  deliveryCost?: number;
}

export function exportOrdersToExcel(orders: ExportableOrder[], monthName: string = "Noviembre_2026") {
  // Encabezados de columnas de control para el comerciante
  const headers = [
    "Nro Pedido",
    "Código Único de Seguimiento",
    "Fecha y Hora",
    "Cliente",
    "Teléfono / WhatsApp",
    "Estado del Pedido",
    "Tipo de Entrega",
    "Dirección / Localidad",
    "Método de Pago",
    "Cant. Artículos",
    "Detalle de Productos",
    "Costo de Envío ($)",
    "Total Facturado ($ ARS)",
  ];

  const statusLabels: Record<string, string> = {
    PENDING: "Pendiente",
    PAID: "Pagado",
    IN_PREPARATION: "En Preparación",
    DELIVERED: "Entregado",
    CANCELLED: "Cancelado",
  };

  const deliveryLabels: Record<string, string> = {
    PICKUP: "Retiro en Local (Gratis)",
    DELIVERY: "Envío a Domicilio",
  };

  const paymentLabels: Record<string, string> = {
    MERCADO_PAGO: "Mercado Pago Online",
    TRANSFER: "Transferencia Bancaria",
  };

  // Filas de datos escapadas para formato CSV de Excel
  const rows = orders.map((o) => [
    `#${o.orderNumber}`,
    `"${o.securityCode}"`,
    `"${o.createdAt}"`,
    `"${o.customerName.replace(/"/g, '""')}"`,
    `"${o.customerPhone}"`,
    `"${statusLabels[o.paymentStatus] || o.paymentStatus}"`,
    `"${deliveryLabels[o.deliveryType] || o.deliveryType}"`,
    `"${(o.address || "Retiro en sucursal").replace(/"/g, '""')}"`,
    `"${paymentLabels[o.paymentMethod] || o.paymentMethod}"`,
    o.itemsCount,
    `"${o.itemsSummary.replace(/"/g, '""')}"`,
    o.deliveryCost || 0,
    o.total,
  ]);

  // Fila de resumen financiero al final de la planilla
  const totalRevenue = orders
    .filter((o) => o.paymentStatus !== "CANCELLED")
    .reduce((sum, o) => sum + o.total, 0);

  const summaryRow = [
    '"TOTAL MES"',
    '""',
    '""',
    '""',
    '""',
    `"${orders.length} pedidos totales"`,
    '""',
    '""',
    '""',
    '""',
    '""',
    '""',
    totalRevenue,
  ];

  // Construir contenido CSV delimitado por punto y coma (estándar Excel en español)
  const csvContent =
    "\uFEFF" + // UTF-8 BOM para evitar problemas de codificación en Excel
    [
      headers.join(";"),
      ...rows.map((row) => row.join(";")),
      summaryRow.join(";"),
    ].join("\r\n");

  // Descarga automática en el navegador
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `Reporte_Mensual_Pedidos_buyit_${monthName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
