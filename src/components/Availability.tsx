"use client";

import { useParisNow } from "@/lib/time";

// Disponibilité simulée : urgences de 7 h à 22 h, 7 jours sur 7.
export default function Availability({ tone = "light" }: { tone?: "light" | "dark" }) {
  const now = useParisNow();
  const base = tone === "dark" ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-white text-ink ring-1 ring-ink/10";

  if (!now) {
    return <span className={`inline-flex min-h-9 w-fit items-center rounded-full px-4 py-2 text-sm font-semibold ${base}`}>Urgences 7j/7, de 7 h à 22 h</span>;
  }

  const open = now.minutes >= 7 * 60 && now.minutes < 22 * 60;
  // Délai plus long aux heures de pointe, pour le réalisme.
  const rush = (now.minutes >= 7 * 60 && now.minutes < 9 * 60) || (now.minutes >= 17 * 60 && now.minutes < 19 * 60);
  const eta = rush ? 50 : 35;

  return (
    <span role="status" className={`inline-flex min-h-9 w-fit items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold ${base}`}>
      <span className="relative flex size-2.5" aria-hidden="true">
        {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60" />}
        <span className={`relative inline-flex size-2.5 rounded-full ${open ? "bg-green-500" : "bg-amber-500"}`} />
      </span>
      {open ? `Technicien disponible · arrivée ~${eta} min` : "Hors horaires d'urgence · rappel dès 7 h"}
    </span>
  );
}
