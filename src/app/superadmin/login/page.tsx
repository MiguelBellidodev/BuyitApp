"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { BuyitLogo } from "@/components/brand/BuyitLogo";
import { verifySuperAdminAuth } from "@/actions/superadmin.actions";
import { ShieldAlert, Lock, Mail, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const isValid = await verifySuperAdminAuth(email, password);
    setLoading(false);

    if (isValid) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("superadmin_auth", "true");
      }
      router.push("/superadmin");
    } else {
      setError("Credenciales maestras inválidas. Acceso restringido al Administrador.");
    }
  };

  return (
    <div className="min-h-screen bg-[#070512] text-white flex flex-col justify-between p-6 relative overflow-hidden">
      {/* Glow de Fondo */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-red-600/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between z-10">
        <Link href="/">
          <BuyitLogo variant="full" size="md" theme="dark" />
        </Link>
        <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
          Super Admin
        </span>
      </div>

      {/* Formulario */}
      <div className="max-w-md w-full mx-auto my-auto z-10 py-6">
        <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center mx-auto border border-red-500/20">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black text-white">Backoffice de Plataforma</h1>
            <p className="text-xs text-zinc-400">
              Panel exclusivo para el dueño del SaaS. Administra todas las tiendas, usuarios y cobros.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                Usuario / Correo Maestro
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@buyit.app"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 focus:border-red-500 text-sm text-white focus:outline-none transition font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                Contraseña Privada
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 focus:border-red-500 text-sm text-white focus:outline-none transition font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Ingresar al Backoffice</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="p-3 bg-white/[0.02] rounded-2xl border border-white/5 text-[11px] text-zinc-400 space-y-1">
            <p className="font-bold text-zinc-300">Tus Credenciales Maestras:</p>
            <p>Usuario: <code className="text-white font-mono">admin@buyit.app</code></p>
            <p>Contraseña: <code className="text-white font-mono">BuyitMaster2026!</code></p>
          </div>
        </div>
      </div>

      <div className="max-w-md w-full mx-auto text-center text-xs text-zinc-600 z-10">
        buyit Master Administration Protocol
      </div>
    </div>
  );
}
