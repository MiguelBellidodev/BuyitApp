"use client";

import React, { useEffect, useState } from "react";
import { getStoreBySlug, StoreFullData } from "@/actions/store.actions";
import { CheckoutContainer } from "@/components/checkout/CheckoutContainer";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage({
  params,
}: {
  params: { storeSlug: string };
}) {
  const storeSlug = params.storeSlug || "urban-style";
  const [data, setData] = useState<StoreFullData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const res = await getStoreBySlug(storeSlug);
      setData(res);
      setLoading(false);
    }
    loadData();
  }, [storeSlug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-buyit-light flex flex-col items-center justify-center p-4">
        <BuyitLogo variant="icon" size="xl" className="animate-bounce" />
        <p className="mt-4 text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-buyit-purple" />
          Iniciando checkout seguro...
        </p>
      </div>
    );
  }

  if (!data?.store) {
    return (
      <div className="min-h-screen bg-buyit-light flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-xl font-bold text-zinc-900">Tienda no encontrada</h1>
        <Link
          href="/"
          className="mt-4 px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] pb-12">
      {/* Header del Checkout */}
      <header className="bg-white border-b border-zinc-100 py-3.5 px-4 sticky top-0 z-30">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <Link
            href={`/${storeSlug}`}
            className="flex items-center gap-2 text-xs font-bold text-zinc-600 hover:text-black transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la tienda</span>
          </Link>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
              Checkout Seguro
            </span>
          </div>
        </div>
      </header>

      {/* Flujo Multi-paso de Checkout */}
      <main>
        <CheckoutContainer store={data.store} zones={data.zones} />
      </main>
    </div>
  );
}
