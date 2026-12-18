# buyit - WhatsApp Commerce & Catálogos Digitales Inteligentes

![buyit Brand Identity](https://raw.githubusercontent.com/buyit/brand/main/logo.png)

**buyit** es una plataforma SaaS de comercio conversacional de próxima generación construida con **Next.js 14/15 (App Router, Server Components y Server Actions)**, **TypeScript en modo estricto**, **Tailwind CSS**, **Prisma ORM**, **Mercado Pago Checkout Pro** y **PostgreSQL**.

Diseñada para reemplazar catálogos estáticos en PDF y plataformas de e-commerce pesadas, **buyit** ofrece una experiencia mobile-first ultrarrápida que permite a los usuarios armar su pedido en segundos y enviarlo formateado directamente al WhatsApp del comercio con link de pago seguro integrado.

---

## 🚀 Arquitectura y Stack Tecnológico

*   **Frontend & Full Stack:** Next.js 14/15 con App Router y Server Actions para mutaciones sin estado del lado del cliente.
*   **Lenguaje:** TypeScript 5.4+ con `strict: true`.
*   **Estilos y Sistema de Diseño:** Tailwind CSS con tokens de la identidad visual **buyit** (Gradiente característico Coral-Magenta-Índigo, grilla de 8px y tipografía geométrica redondeada).
*   **Animaciones:** Framer Motion y micro-animaciones CSS para una sensación táctil fluida.
*   **Base de Datos & ORM:** PostgreSQL con **Prisma ORM** bajo una arquitectura multi-tenant con aislamiento lógico por tienda (`store_slug`).
*   **Pasarela de Pago:** SDK oficial de **Mercado Pago** (Checkout Pro) con generación dinámica de preferencias (`init_point`), webhooks con validación de firma criptográfica (`X-Signature`) y control estricto de idempotencia.
*   **Canal de Venta:** Integración nativa con la API de enlaces de WhatsApp (`https://wa.me/{telefono}?text={mensaje}`) con plantilla estructurada.

---

## 📁 Estructura del Proyecto (Aislamiento Total)

```
buyit/
├── prisma/
│   ├── schema.prisma             # Modelo de datos multi-tenant (Store, Product, Variant, Order, etc.)
│   └── seed.ts                   # Semilla con catálogo demo completo (Urban Style Co.)
├── src/
│   ├── actions/
│   │   ├── coupon.actions.ts     # Validación server-side de cupones (mínimos y vigencia)
│   │   ├── order.actions.ts      # Cálculo de precios en servidor, preferencia MP y # secuencial
│   │   └── store.actions.ts      # Consulta tenant por slug con fallback a mock
│   ├── app/
│   │   ├── [storeSlug]/
│   │   │   ├── checkout/
│   │   │   │   └── page.tsx      # Flujo de Checkout en pasos mobile-first
│   │   │   └── page.tsx          # Storefront de catálogo en vivo del cliente
│   │   ├── admin/
│   │   │   └── page.tsx          # Dashboard administrativo para el comerciante
│   │   ├── api/
│   │   │   └── webhooks/
│   │   │       └── mercadopago/  # Webhook IPN con verificación HMAC-SHA256
│   │   ├── globals.css           # Directivas Tailwind y micro-animaciones
│   │   ├── layout.tsx            # Root layout con Google Font Plus Jakarta Sans
│   │   └── page.tsx              # Landing promocional de la plataforma buyit
│   ├── components/
│   │   ├── admin/
│   │   │   ├── CatalogManager.tsx# CRUD de productos, imágenes y stock
│   │   │   ├── CouponManager.tsx # Creación de códigos promocionales
│   │   │   ├── KanbanBoard.tsx   # Tablero de pedidos (Pendiente, Pagado, etc.)
│   │   │   └── StoreSettings.tsx # Configuración de datos bancarios y Mercado Pago
│   │   ├── brand/
│   │   │   └── BuyitLogo.tsx     # Isotipo SVG 'b' y wordmark oficial buyit
│   │   ├── checkout/
│   │   │   └── CheckoutContainer.tsx # Orquestador de pasos (Datos, Entrega, Pago, WhatsApp)
│   │   └── storefront/
│   │       ├── AnnouncementBar.tsx   # Banner superior deslizable
│   │       ├── CartDrawer.tsx        # Drawer lateral del carrito
│   │       ├── CategoryGrid.tsx      # Selector de categorías con badges dinámicos
│   │       ├── FloatingCartBar.tsx   # Barra flotante sticky inferior
│   │       ├── LocationModal.tsx     # Mapa y dirección para retiro
│   │       ├── ProductCard.tsx       # Tarjeta de producto con badge de stock
│   │       ├── ProductDetailModal.tsx# Zoom, variantes, observaciones y selector
│   │       ├── StoreHeader.tsx       # Búsqueda instantánea en vivo con debounce
│   │       └── StoreInfoModal.tsx    # Horarios, tel: y wa.me directo
│   ├── lib/
│   │   ├── cart-store.ts         # Estado global del carrito (Zustand + LocalStorage)
│   │   ├── mercadopago.ts        # SDK Mercado Pago y verificación de X-Signature
│   │   ├── mock-data.ts          # Datos demo locales para ejecución instantánea
│   │   ├── prisma.ts             # Cliente Prisma singleton
│   │   ├── utils.ts              # Helpers de formato de moneda y código de seguridad
│   │   └── whatsapp.ts           # Formateador de mensaje con la plantilla reglamentaria
│   └── types/
│       └── index.ts              # Tipos TypeScript estrictos
├── tailwind.config.ts            # Tokens de diseño y gradientes buyit
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🛠️ Guía de Despliegue Paso a Paso

### 1. Requisitos Previos
*   **Node.js 18.17+** o superior.
*   **NPM**, **PNPM** o **Yarn**.
*   Base de datos **PostgreSQL** (local, Neon, Supabase o Railway).

### 2. Clonación e Instalación
```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-organizacion/buyit.git
cd buyit

# 2. Instalar dependencias
npm install
```

### 3. Configuración de Variables de Entorno
Copia el archivo `.env.example` a `.env`:
```bash
cp .env.example .env
```
Edita `.env` con tus claves reales:
```env
# Base de Datos PostgreSQL
DATABASE_URL="postgresql://postgres:password@localhost:5432/buyit_db?schema=public"

# URL Base de la Aplicación
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_DEFAULT_STORE_SLUG="urban-style"

# Credenciales de Mercado Pago (Checkout Pro)
MP_ACCESS_TOKEN="APP_USR-xxxx-xxxxxx-xxxxxx-xxxx"
MP_PUBLIC_KEY="APP_USR-xxxx-xxxx-xxxx-xxxx"
MP_WEBHOOK_SECRET="tu_secreto_de_webhook_mp"
```

### 4. Inicializar la Base de Datos
```bash
# Generar el cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Cargar catálogo de prueba inicial (Urban Style Co.)
npm run prisma:seed
```

### 5. Iniciar Servidor de Desarrollo
```bash
npm run dev
```
Abre tu navegador en:
*   **Landing Page de buyit:** `http://localhost:3000`
*   **Catálogo Storefront:** `http://localhost:3000/urban-style`
*   **Panel Administrativo:** `http://localhost:3000/admin`

---

## 🛡️ Mecanismos de Seguridad y Resiliencia

1.  **Prevención de Manipulación de Precios:**
    Los precios no se confían al payload enviado por el navegador. En el Server Action `createOrderAction`, el subtotal, los costos de envío y los descuentos de cupones se recalculan consultando la base de datos en el servidor.
2.  **Validación Criptográfica de Webhooks (Mercado Pago):**
    Cada notificación de pago valida el encabezado `X-Signature` mediante HMAC-SHA256 comparándolo con el `MP_WEBHOOK_SECRET`.
3.  **Idempotencia contra Duplicaciones:**
    El campo `mpPaymentId` en la tabla `Order` tiene una restricción única (`@unique`). Si Mercado Pago envía múltiples webhooks para el mismo pago, el sistema detecta la condición y responde con `200 OK` sin re-ejecutar mutaciones ni alterar el estado.
4.  **Sanitización de Entradas y Prevención de XSS:**
    Todos los campos de texto (nombre, observaciones, cupón) son sanitizados y delimitados con límites estrictos (ej. 150 caracteres para observaciones de producto).

---

## 📱 Plantilla Oficial del Mensaje de WhatsApp

El módulo `src/lib/whatsapp.ts` genera automáticamente el siguiente formato exacto con emojis e información estructurada:

```text
🛍️ *¡Hola! Quiero realizar el siguiente pedido.*

━━━━━━━━━━━━━━━━━━
📋 *RESUMEN DE MI PEDIDO*

🆔 *Pedido:* #551
🔐 *Código:* ZZ52-UKJ9-D7TR
🏪 *Tienda:* Urban Style Co.
📅 *Fecha:* 04/11/26 - 20:15 hs

━━━━━━━━━━━━━━━━━━
👤 *DATOS DEL CLIENTE*

*Nombre:* Lucía Martínez
*Teléfono:* 5491144332211

━━━━━━━━━━━━━━━━━━
📦 *ENTREGA*

🚚 *Modalidad:* Envío a domicilio
📍 *Dirección / Retiro:* Av. Santa Fe 2450
🏘️ *Barrio:* Palermo / Colegiales / Belgrano

━━━━━━━━━━━━━━━━━━
🛒 *DETALLE DE PRODUCTOS*

• 1x Remera Oversize Acid Washed [Talle: M | Color: Negro Gastado] - $18.500
  ↳ _Obs: "Si es posible para regalo, gracias"_

━━━━━━━━━━━━━━━━━━
💳 *INFORMACIÓN DE PAGO*

*Medio de pago:* Pago Online (Mercado Pago / Billeteras / Tarjetas)

💰 *TOTAL A PAGAR*
*$21.000*

🔗 *Enlace de Pago Seguro (Mercado Pago):*
https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=...

━━━━━━━━━━━━━━━━━━

✅ *¡Quedo a la espera de la confirmación de mi pedido!*

¡Muchas gracias!
```

---

## ❓ Preguntas Frecuentes (FAQs Técnicas)

### 1. ¿Qué sucede si la base de datos PostgreSQL no está conectada localmente?
**buyit** incluye una capa de resiliencia en `src/lib/mock-data.ts`. Si la base de datos se encuentra fuera de línea o aún no se ha configurado la variable `DATABASE_URL`, el catálogo, el checkout y el panel administrativo funcionan de inmediato en modo demostración para agilizar pruebas de UI sin errores en pantalla.

### 2. ¿Cómo funciona la generación de links de pago si aún no tengo credenciales de Mercado Pago?
Si no defines `MP_ACCESS_TOKEN` o mantienes el token de ejemplo, el sistema genera automáticamente un enlace de pago simulado interactivo que permite validar el flujo de compra completo sin necesidad de tarjetas reales ni saldo bancario.

### 3. ¿El cliente necesita tener instalada la aplicación de Mercado Pago?
No. Tal como se notifica en el paso de pago del checkout, el link permite abonar con tarjetas de crédito, débito o dinero en cuenta como invitado sin necesidad de registrarse.

---

## 📖 Manual de Usuario para el Comerciante

### 1. ¿Cómo ver y gestionar los pedidos entrantes?
1. Ingresa a tu panel de control en `/admin` y selecciona la pestaña **Pedidos (Kanban)**.
2. Cada pedido recibido aparecerá en la columna **Pendiente**.
3. Al recibir el comprobante o la confirmación de Mercado Pago, haz clic en **Aprobar** para mover el pedido a la columna **Pagado**.
4. Puedes avanzar el pedido a **En Preparación** y finalmente a **Entregado** conforme lo despaches.
5. Puedes hacer clic en el botón verde con el icono de WhatsApp en cualquier tarjeta para abrir directamente una conversación con el cliente.

### 2. ¿Cómo editar precios o agregar nuevos productos?
1. En el panel de control, entra en la pestaña **Catálogo & Stock**.
2. Haz clic en **Nuevo Producto**.
3. Ingresa el nombre, categoría, precio actual y opcionalmente el **Precio Anterior Tachado** (útil para resaltar descuentos del tipo "Antes $32.000 / Ahora $18.500").
4. Define el stock disponible y la URL de la imagen WebP.
5. Haz clic en **Guardar Producto**. El cambio se reflejará al instante en tu tienda.

### 3. ¿Cómo crear cupones de descuento?
1. Dirígete a la pestaña **Cupones de Descuento**.
2. Presiona **Crear Cupón**.
3. Elige si el descuento será en **Porcentaje** (ej. 10 para 10% OFF) o un **Monto Fijo** (ej. $3.000 de descuento).
4. Opcionalmente, especifica una compra mínima (ej. $20.000) para incentivar compras más grandes.
5. Presiona **Guardar Cupón** y compártelo en tus historias de Instagram o estados de WhatsApp.
