"use client";

import React, { useState } from "react";
import { X, Sparkles } from "lucide-react";

interface AnnouncementBarProps {
  announcement?: string | null;
  active?: boolean;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  announcement,
  active = true,
}) => {
  const [visible, setVisible] = useState(true);

  if (!active || !announcement || !visible) return null;

  return (
    <div className="relative w-full bg-buyit-dark text-white text-xs sm:text-sm py-2 px-4 overflow-hidden border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-1 flex items-center justify-center gap-2 text-center font-medium overflow-hidden">
          <Sparkles className="w-3.5 h-3.5 text-buyit-coral shrink-0 animate-pulse" />
          <p className="truncate tracking-wide text-zinc-100">
            {announcement}
          </p>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="ml-2 text-zinc-400 hover:text-white transition-colors shrink-0 p-1"
          aria-label="Cerrar anuncio"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
