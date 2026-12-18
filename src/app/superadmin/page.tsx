"use client";

import React, { useState, useEffect } from "react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import {
  getSuperAdminDashboardData,
  toggleStoreActiveAction,
  updateStorePlanAction,
  deleteStoreAction,
  sendRenewalReminderEmailAction,
} from "@/actions/superadmin.actions";
import {
  Store,
  Users,
  CreditCard,
  ShieldAlert,
  ExternalLink,
  Power,
  Calendar,
  Sparkles,
  TrendingUp,
  LogOut,
  Loader2,
  Check,
  Trash2,
  Clock,
  AlertTriangle,
  Mail,
  Send,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { SubscriptionPlanType } from "@/types";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SuperAdminDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"stores" | "users">("stores");
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [sendingEmailId, setSendingEmailId] = useState<string | null>(null);

  useEffect(() => {
    // Verificar si tiene sesión superadmin en sessionStorage
    const isAuthed = sessionStorage.getItem("superadmin_auth");
    if (!isAuthed) {
      router.push("/superadmin/login");
      return;
    }

    async function loadData() {
      setLoading(true);
      const res = await getSuperAdminDashboardData();
      setData(res);
      setLoading(false);
    }
    loadData();
  }, [router]);

  const handleSendReminderEmail = async (store: any, diffDays: number) => {
    setSendingEmailId(store.id);
    const res = await sendRenewalReminderEmailAction(
      store.id,
      store.name,
      store.ownerEmail,
      store.ownerName,
      store.plan,
      diffDays
    );
    setSendingEmailId(null);

    if (res.success) {
      setFeedbackMsg({
        type: "success",
        text: `📧 Correo enviado a ${store.ownerEmail}: Se notificó que ${
          diffDays > 0 ? `le quedan ${diffDays} días` : "su membresía está vencida"
        } en el Plan ${store.plan}.`,
      });
    } else {
      setFeedbackMsg({
        type: "error",
        text: res.error || "Error al enviar el email de recordatorio.",
      });
    }
    setTimeout(() => setFeedbackMsg(null), 5000);
  };

  const handleToggleActive = async (storeId: string, currentActive: boolean) => {
    await toggleStoreActiveAction(storeId, !currentActive);
    setData((prev: any) => ({
      ...prev,
      stores: prev.stores.map((s: any) =>
        s.id === storeId ? { ...s, isActive: !currentActive } : s
      ),
    }));
  };

  const handleChangePlan = async (
    storeId: string,
    newPlan: SubscriptionPlanType
  ) => {
    await updateStorePlanAction(storeId, newPlan, "ACTIVE", 30);
    setData((prev: any) => ({
      ...prev,
      stores: prev.stores.map((s: any) =>
        s.id === storeId ? { ...s, plan: newPlan, planStatus: "ACTIVE", planExpiresAt: new Date(Date.now() + 30 * 86400000) } : s
      ),
    }));
    setFeedbackMsg({
      type: "success",
      text: `Plan de la tienda actualizado a ${newPlan} (activo por 30 días).`,
    });
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleDeleteStore = async (storeId: string, storeName: string) => {
    const confirmed = confirm(
      `⚠️ ATENCIÓN SUPER ADMIN:\n\n¿Estás seguro de que deseas ELIMINAR permanentemente la tienda "${storeName}"?\n\nEsta acción borrará irrevocablemente su catálogo, productos, pedidos y cupones.`
    );
    if (!confirmed) return;

    await deleteStoreAction(storeId);

    setData((prev: any) => {
      const remainingStores = prev.stores.filter((s: any) => s.id !== storeId);
      const paidStores = remainingStores.filter((s: any) => s.planStatus === "ACTIVE").length;
      const trialStores = remainingStores.filter((s: any) => s.planStatus === "TRIAL").length;
      return {
        ...prev,
        stores: remainingStores,
        stats: {
          ...prev.stats,
          totalStores: remainingStores.length,
          paidStores,
          trialStores,
        },
      };
    });

    setFeedbackMsg({
      type: "success",
      text: `La tienda "${storeName}" ha sido eliminada permanentemente del sistema.`,
    });
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("superadmin_auth");
    router.push("/superadmin/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070512] text-white flex flex-col items-center justify-center p-4">
        <Loader2 className="w-8 h-8 animate-spin text-red-500 mb-3" />
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
          Cargando Backoffice Maestro...
        </p>
      </div>
    );
  }

  const { stats, stores, users } = data;

  return (
    <div className="min-h-screen bg-[#070512] text-white flex flex-col">
      {/* Top Bar Super Admin */}
      <header className="border-b border-white/10 bg-[#070512]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BuyitLogo variant="full" size="md" theme="dark" />
            <span className="px-2.5 py-0.5 rounded-full bg-red-600/30 text-red-400 border border-red-500/40 text-[10px] font-black uppercase tracking-wider">
              Plataforma Backoffice
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-400 hidden sm:inline">
              Super Admin: <code className="text-white font-mono">admin@buyit.app</code>
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-red-400 transition border border-white/10"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full p-4 sm:p-6 space-y-6 flex-1">
        {/* Banner de Feedback */}
        {feedbackMsg && (
          <div
            className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 animate-fade-in ${
              feedbackMsg.type === "success"
                ? "bg-emerald-950/80 border border-emerald-500/40 text-emerald-300"
                : "bg-red-950/80 border border-red-500/40 text-red-300"
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>{feedbackMsg.text}</span>
          </div>
        )}

        {/* Métricas Globales del SaaS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-1">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">Total Tiendas</span>
              <Store className="w-4 h-4 text-buyit-coral" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{stats.totalStores}</p>
            <p className="text-[11px] text-zinc-500">Registradas en la app</p>
          </div>

          <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-1">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">Planes Pagados</span>
              <CreditCard className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{stats.paidStores}</p>
            <p className="text-[11px] text-emerald-400 font-semibold">Suscripciones activas</p>
          </div>

          <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-1">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">Pruebas 15 Días</span>
              <Calendar className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{stats.trialStores}</p>
            <p className="text-[11px] text-amber-400 font-semibold">En período trial</p>
          </div>

          <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-1">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">MRR Estimado</span>
              <TrendingUp className="w-4 h-4 text-buyit-magenta" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">
              ${formatCurrency(stats.mrr)}
            </p>
            <p className="text-[11px] text-zinc-500">Facturación mensual</p>
          </div>
        </div>

        {/* Pestañas de Navegación */}
        <div className="flex gap-2 border-b border-white/10 pb-2">
          <button
            onClick={() => setActiveTab("stores")}
            className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "stores"
                ? "bg-white/10 text-white border border-white/15"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Tiendas ({stores.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "users"
                ? "bg-white/10 text-white border border-white/15"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Usuarios ({users.length})</span>
          </button>
        </div>

        {/* TAB 1: GESTIÓN DE TIENDAS */}
        {activeTab === "stores" && (
          <div className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Comercios, Catálogos & Facturación</h3>
                <p className="text-xs text-zinc-400">
                  Controla la habilitación de tiendas, ciclos de facturación, fechas de activación/vencimiento y eliminación.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.02] border-b border-white/5 text-zinc-400 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-4">Tienda</th>
                    <th className="p-4">Dueño</th>
                    <th className="p-4">Plan Actual</th>
                    <th className="p-4">Ciclo de Facturación (Activación / Vencimiento)</th>
                    <th className="p-4 text-center">Habilitada</th>
                    <th className="p-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {stores.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-zinc-500">
                        No hay tiendas registradas en la plataforma.
                      </td>
                    </tr>
                  ) : (
                    stores.map((s: any) => {
                      // Cálculo de fechas y días restantes
                      const targetDate = s.planExpiresAt || s.trialEndsAt;
                      const hasDate = !!targetDate;
                      const diffDays = hasDate
                        ? Math.ceil((new Date(targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                        : 0;

                      const planPrice =
                        s.plan === "PRO" ? 35000 : s.plan === "ESPECIALISTA" ? 25500 : 19000;

                      return (
                        <tr key={s.id} className="hover:bg-white/[0.02] transition">
                          {/* Datos Tienda */}
                          <td className="p-4">
                            <p className="font-bold text-white text-sm">{s.name}</p>
                            <p className="text-[11px] text-zinc-400 font-mono">/{s.slug}</p>
                            <p className="text-[10px] text-zinc-500 mt-0.5">
                              {s.productsCount || 0} prods | {s.ordersCount || 0} pedidos
                            </p>
                          </td>

                          {/* Datos Dueño */}
                          <td className="p-4">
                            <p className="font-medium text-white">{s.ownerName}</p>
                            <p className="text-[11px] text-zinc-500">{s.ownerEmail}</p>
                            <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{s.phone}</p>
                          </td>

                          {/* Dropdown de Plan para Cambiar en Vivo */}
                          <td className="p-4">
                            <div className="space-y-1.5">
                              <select
                                value={s.plan}
                                onChange={(e) =>
                                  handleChangePlan(s.id, e.target.value as SubscriptionPlanType)
                                }
                                className="bg-white/10 border border-white/20 text-white rounded-xl px-2.5 py-1 text-xs font-bold focus:outline-none focus:border-buyit-purple"
                              >
                                <option value="PRINCIPIANTE" className="bg-zinc-900 text-white">
                                  Principiante ($19k)
                                </option>
                                <option value="ESPECIALISTA" className="bg-zinc-900 text-white">
                                  Especialista ($25.5k)
                                </option>
                                <option value="PRO" className="bg-zinc-900 text-white">
                                  PRO ★ ($35k)
                                </option>
                              </select>

                              <span
                                className={`inline-block px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                                  s.planStatus === "ACTIVE"
                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                    : s.planStatus === "TRIAL"
                                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                                }`}
                              >
                                {s.planStatus === "TRIAL" ? "Prueba 15 Días" : s.planStatus}
                              </span>
                            </div>
                          </td>

                          {/* Ciclo de Facturación (Activación & Vencimiento) */}
                          <td className="p-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 text-zinc-300 text-[11px]">
                                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                                <span>
                                  Activado:{" "}
                                  <strong className="text-white font-medium">
                                    {s.createdAt ? new Date(s.createdAt).toLocaleDateString("es-AR") : "01/11/2026"}
                                  </strong>
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5 text-zinc-300 text-[11px]">
                                <Clock className="w-3.5 h-3.5 text-buyit-coral" />
                                <span>
                                  Vencimiento:{" "}
                                  <strong className="text-white font-medium">
                                    {targetDate ? new Date(targetDate).toLocaleDateString("es-AR") : "30/11/2026"}
                                  </strong>
                                </span>
                              </div>

                              <div className="flex items-center gap-2 pt-0.5">
                                <span
                                  className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold ${
                                    diffDays > 5
                                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                      : diffDays > 0
                                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                                  }`}
                                >
                                  {diffDays > 0 ? `Quedan ${diffDays} días` : "Plan Vencido"}
                                </span>

                                <span className="text-[10px] text-zinc-400 font-mono">
                                  ${formatCurrency(planPrice)}/mes
                                </span>
                              </div>

                              {/* Botón Enviar Email de Recordatorio */}
                              <div className="pt-1.5 flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleSendReminderEmail(s, diffDays)}
                                  disabled={sendingEmailId === s.id}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-buyit-purple/20 hover:bg-buyit-purple/35 text-buyit-purple border border-buyit-purple/30 text-[11px] font-bold transition shadow-xs active:scale-95 disabled:opacity-50"
                                  title={`Enviar correo de recordatorio a ${s.ownerEmail}`}
                                >
                                  <Mail className="w-3.5 h-3.5 text-buyit-coral" />
                                  <span>{sendingEmailId === s.id ? "Enviando..." : "Enviar Email"}</span>
                                </button>

                                <a
                                  href={`mailto:${s.ownerEmail}?subject=${encodeURIComponent(
                                    `⚠️ Tu membresía de buyit para "${s.name}" está próxima a vencer`
                                  )}&body=${encodeURIComponent(
                                    `Hola ${s.ownerName},\n\nTe escribimos desde buyit para recordarte que a tu tienda "${s.name}" le quedan ${
                                      diffDays > 0 ? diffDays : 0
                                    } días de membresía en el Plan ${s.plan}.\n\nPara seguir disfrutando de tu catálogo digital inteligente y cobros automáticos sin interrupciones, puedes renovar tu membresía ingresando a tu panel:\nhttps://buyit-xi.vercel.app/admin\n\n¡Muchas gracias!\nEquipo de buyit`
                                  )}`}
                                  className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition"
                                  title="Abrir plantilla en cliente de correo (Gmail/Outlook)"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          </td>

                          {/* Toggle Habilitada / Suspendida */}
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleToggleActive(s.id, s.isActive)}
                              className={`p-2 rounded-xl transition ${
                                s.isActive
                                  ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                                  : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                              }`}
                              title={s.isActive ? "Suspender Tienda" : "Habilitar Tienda"}
                            >
                              <Power className="w-4 h-4" />
                            </button>
                            <span className="block text-[9px] text-zinc-500 mt-1">
                              {s.isActive ? "Activa" : "Pausada"}
                            </span>
                          </td>

                          {/* Acciones: Ver Tienda y Eliminar */}
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link
                                href={`/${s.slug}`}
                                target="_blank"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
                                title="Ver catálogo público"
                              >
                                <span>Ver</span>
                                <ExternalLink className="w-3 h-3 text-zinc-400" />
                              </Link>

                              <button
                                onClick={() => handleDeleteStore(s.id, s.name)}
                                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/25 text-red-400 hover:text-red-300 transition border border-red-500/20"
                                title="Eliminar Tienda Permanentemente"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: GESTIÓN DE USUARIOS */}
        {activeTab === "users" && (
          <div className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-white/10">
              <h3 className="text-base font-bold text-white">Usuarios de la Plataforma</h3>
              <p className="text-xs text-zinc-400">
                Lista de todos los usuarios registrados y roles del sistema.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.02] border-b border-white/5 text-zinc-400 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-4">Usuario</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">WhatsApp</th>
                    <th className="p-4">Rol</th>
                    <th className="p-4">Tiendas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((u: any) => (
                    <tr key={u.id} className="hover:bg-white/[0.02] transition">
                      <td className="p-4 font-bold text-white">{u.name}</td>
                      <td className="p-4 text-zinc-400">{u.email}</td>
                      <td className="p-4 text-zinc-400 font-mono">{u.phone}</td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            u.isSuperAdmin
                              ? "bg-red-500/20 text-red-400 border border-red-500/30"
                              : "bg-white/10 text-zinc-300"
                          }`}
                        >
                          {u.isSuperAdmin ? "Super Admin" : u.role}
                        </span>
                      </td>
                      <td className="p-4 text-zinc-400">{u.storesCount} tienda(s)</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
