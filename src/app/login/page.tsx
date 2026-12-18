"use client";

import React, { useState } from "react";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Mail,
  User,
} from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Formulario de acceso directo y seguro
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      const derivedName = name.trim() || email.split("@")[0].replace(/[._]/g, " ");

      const res = await signIn("demo-google", {
        redirect: false,
        email: email.trim().toLowerCase(),
        name: derivedName,
      });

      if (res?.ok) {
        router.push(
          `/onboarding?email=${encodeURIComponent(
            email.trim().toLowerCase()
          )}&name=${encodeURIComponent(derivedName)}`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0B1C] text-white flex flex-col justify-between p-6 relative overflow-hidden">
      {/* Glow de Fondo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[320px] bg-gradient-to-tr from-buyit-coral/25 via-buyit-magenta/30 to-buyit-indigo/25 blur-[130px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between z-10">
        <Link href="/">
          <BuyitLogo variant="full" size="md" theme="dark" />
        </Link>
        <Link
          href="/"
          className="text-xs text-zinc-400 hover:text-white font-medium transition"
        >
          Volver al Inicio
        </Link>
      </div>

      {/* Tarjeta de Autenticación */}
      <div className="max-w-md w-full mx-auto my-auto z-10 py-6">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-buyit-coral" />
              <span>Acceso para Comerciantes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Crea tu Catálogo Inteligente
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Ingresa con tu correo electrónico para dar de alta tu tienda y administrar tus pedidos.
            </p>
          </div>

          {/* Formulario Limpio y Profesional */}
          <form onSubmit={handleLogin} className="space-y-4 pt-1">
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                Correo Electrónico (Gmail o comercial) *
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@gmail.com"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 focus:bg-white/15 focus:border-buyit-coral text-sm text-white placeholder:text-zinc-500 focus:outline-none transition font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                Tu Nombre y Apellido (Opcional)
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Sebastian Marcos Contreras"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 focus:bg-white/15 focus:border-buyit-coral text-sm text-white placeholder:text-zinc-500 focus:outline-none transition font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-buyit-coral via-buyit-magenta to-buyit-indigo text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(217,70,239,0.4)] hover:shadow-[0_0_35px_rgba(217,70,239,0.7)] active:scale-[0.98] transition disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Iniciando sesión...</span>
                </>
              ) : (
                <>
                  <span>Continuar a Crear mi Tienda</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Ventajas */}
          <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Sin comisiones fijas por venta (0%)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Pedidos directos a tu WhatsApp oficial con link de pago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-md w-full mx-auto text-center text-xs text-zinc-500 z-10 flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-zinc-400" />
        <span>Autenticación protegida y segura en buyit</span>
      </div>
    </div>
  );
}
