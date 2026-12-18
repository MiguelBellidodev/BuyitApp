"use client";

import React, { useState, useRef } from "react";
import { User, Phone, Mail, Shield, LogOut, Check, Save, UploadCloud, Camera, Trash2 } from "lucide-react";
import { signOut } from "next-auth/react";
import { updateUserProfileAction } from "@/actions/user.actions";

export const UserProfileTab: React.FC = () => {
  const [name, setName] = useState("Martín Benítez");
  const [email] = useState("comerciante.demo@buyit.app");
  const [phone, setPhone] = useState("5491138495021");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [role] = useState("MERCHANT");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("La imagen no debe superar los 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setAvatarUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await updateUserProfileAction("usr-demo-01", name, phone);
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: "/login" });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-zinc-900">Mi Perfil</h2>
          <p className="text-xs text-zinc-500">
            Administra tus credenciales de Google, foto de perfil, datos personales y accesos.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Cerrar Sesión</span>
        </button>
      </div>

      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-6"
      >
        {/* Cabecera de Usuario con Avatar y Subida */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-zinc-100">
          <div className="flex items-center gap-4">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleAvatarFile}
              className="hidden"
            />
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={name}
                  className="w-16 h-16 rounded-2xl object-cover shadow-md border-2 border-white ring-2 ring-zinc-200"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-buyit-coral via-buyit-magenta to-buyit-indigo flex items-center justify-center text-white text-2xl font-black shadow-md">
                  {name.charAt(0)}
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <Camera className="w-5 h-5" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-zinc-900 leading-tight">
                {name}
              </h3>
              <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
                <Mail className="w-3 h-3 text-zinc-400" />
                <span>{email}</span>
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                  Cuenta Verificada
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                  Rol: {role}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold transition flex items-center gap-1.5"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Subir Foto</span>
            </button>
            {avatarUrl && (
              <button
                type="button"
                onClick={() => setAvatarUrl(null)}
                className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition"
                title="Eliminar foto"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Campos Editables */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                Nombre y Apellido
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm font-medium text-zinc-900 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                WhatsApp Personal de Contacto
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-buyit-indigo text-sm font-medium text-zinc-900 focus:outline-none transition"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
              Email Principal (Asociado a Google)
            </label>
            <input
              type="email"
              disabled
              value={email}
              className="w-full px-4 py-2.5 rounded-2xl bg-zinc-100 border border-zinc-200 text-sm font-medium text-zinc-400 cursor-not-allowed"
            />
            <p className="text-[11px] text-zinc-400 mt-1">
              Para cambiar tu dirección de correo electrónico, inicia sesión con otra cuenta de Google.
            </p>
          </div>
        </div>

        {/* Botón de Guardar */}
        <div className="flex justify-end pt-4 border-t border-zinc-100">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-buyit-dark hover:bg-zinc-900 text-white font-bold text-xs sm:text-sm shadow-md transition active:scale-[0.98]"
          >
            {saved ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4" />}
            <span>{saved ? "¡Perfil Actualizado!" : "Guardar Cambios"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
