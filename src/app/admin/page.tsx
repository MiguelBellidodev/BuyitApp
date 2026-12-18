"use client";

import React, { useState, useEffect, Suspense } from "react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import { KanbanBoard } from "@/components/admin/KanbanBoard";
import { CatalogManager } from "@/components/admin/CatalogManager";
import { CouponManager } from "@/components/admin/CouponManager";
import { StoreSettings } from "@/components/admin/StoreSettings";
import { UserProfileTab } from "@/components/admin/UserProfileTab";
import { AnalyticsTab } from "@/components/admin/AnalyticsTab";
import { SubscriptionTab } from "@/components/admin/SubscriptionTab";
import { MOCK_STORE } from "@/lib/mock-data";
import { StoreType } from "@/types";
import { getStoreBySlug } from "@/actions/store.actions";
import { useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Ticket,
  Settings,
  User,
  ExternalLink,
  Store as StoreIcon,
  BarChart3,
  CreditCard,
  Crown,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const querySlug = searchParams.get("store");
  const [store, setStore] = useState<StoreType>(MOCK_STORE);
  const [activeTab, setActiveTab] = useState<
    "kanban" | "catalog" | "coupons" | "analytics" | "subscription" | "settings" | "profile"
  >("kanban");

  useEffect(() => {
    const activeSlug =
      querySlug ||
      (typeof window !== "undefined"
        ? localStorage.getItem("buyit_active_store")
        : null);

    if (activeSlug && activeSlug !== "urban-style") {
      getStoreBySlug(activeSlug).then((res) => {
        if (res?.store) {
          setStore(res.store);
        }
      });
    }
  }, [querySlug]);

  const currentPlan = store.plan || "PRINCIPIANTE";
  const planStatus = store.planStatus || "TRIAL";

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      {/* Top Bar de Administración */}
      <header className="bg-white border-b border-zinc-200/80 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BuyitLogo variant="full" size="md" />
            <span className="hidden sm:inline px-2.5 py-0.5 rounded-full bg-buyit-dark text-white text-[10px] font-black uppercase tracking-wider">
              Merchant Panel
            </span>

            {/* Pill del Plan Actual */}
            <button
              onClick={() => setActiveTab("subscription")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide transition ${
                currentPlan === "PRO"
                  ? "bg-buyit-magenta/10 text-buyit-magenta border border-buyit-magenta/30 hover:bg-buyit-magenta/20"
                  : currentPlan === "ESPECIALISTA"
                  ? "bg-buyit-purple/10 text-buyit-purple border border-buyit-purple/30 hover:bg-buyit-purple/20"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
              }`}
            >
              {currentPlan === "PRO" && <Crown className="w-3.5 h-3.5" />}
              {currentPlan === "ESPECIALISTA" && <Sparkles className="w-3.5 h-3.5" />}
              <span>
                Plan {currentPlan}{" "}
                {planStatus === "TRIAL" ? "(15 Días Gratis)" : ""}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {currentPlan !== "PRO" && (
              <button
                onClick={() => setActiveTab("subscription")}
                className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-buyit-coral to-buyit-magenta text-white text-xs font-bold shadow-sm hover:opacity-90 transition active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mejorar Plan</span>
              </button>
            )}

            <Link
              href={`/${store.slug || "urban-style"}`}
              target="_blank"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold transition"
            >
              <StoreIcon className="w-3.5 h-3.5 text-buyit-purple" />
              <span className="hidden sm:inline">Ver Tienda en Vivo</span>
              <ExternalLink className="w-3 h-3 text-zinc-400" />
            </Link>
          </div>
        </div>
      </header>

      {/* Navegación por Pestañas */}
      <div className="bg-white border-b border-zinc-200/60 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 sm:gap-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("kanban")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "kanban"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Pedidos (Kanban)</span>
          </button>

          <button
            onClick={() => setActiveTab("catalog")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "catalog"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Catálogo & Stock</span>
          </button>

          <button
            onClick={() => setActiveTab("coupons")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "coupons"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Cupones</span>
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "analytics"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analíticas Avanzadas</span>
            {currentPlan === "PRINCIPIANTE" && (
              <span className="w-2 h-2 rounded-full bg-amber-500" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("subscription")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "subscription"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Planes & Suscripción</span>
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "settings"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Configuración Tienda</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`py-3.5 px-3 sm:px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition shrink-0 ${
              activeTab === "profile"
                ? "border-buyit-purple text-buyit-purple"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Mi Perfil</span>
          </button>
        </div>
      </div>

      {/* Contenido Principal */}
      <main className="max-w-7xl mx-auto w-full p-4 sm:p-6 flex-1">
        {activeTab === "kanban" && <KanbanBoard />}
        {activeTab === "catalog" && (
          <CatalogManager
            plan={store.plan}
            onUpgradeClick={() => setActiveTab("subscription")}
          />
        )}
        {activeTab === "coupons" && (
          <CouponManager
            plan={store.plan}
            onUpgradeClick={() => setActiveTab("subscription")}
          />
        )}
        {activeTab === "analytics" && (
          <AnalyticsTab
            plan={store.plan}
            onUpgradeClick={() => setActiveTab("subscription")}
          />
        )}
        {activeTab === "subscription" && (
          <SubscriptionTab
            store={store}
            onStoreUpdated={(updated) => setStore(updated)}
          />
        )}
        {activeTab === "settings" && <StoreSettings />}
        {activeTab === "profile" && <UserProfileTab />}
      </main>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
          <BuyitLogo variant="icon" size="lg" className="animate-pulse" />
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
