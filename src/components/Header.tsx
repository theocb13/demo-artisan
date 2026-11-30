"use client";

import { useEffect, useState } from "react";
import { company } from "@/lib/data";

const links = [
  { href: "#services", label: "Services" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#zone", label: "Zone d'intervention" },
  { href: "#avis", label: "Avis" },
];

function Phone({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5s7 7.6 7 12.7a7 7 0 0 1-14 0C5 10.1 12 2.5 12 2.5Z" /></svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight md:text-2xl">{company.name}</span>
            <span className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">{company.trade}</span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-blue">
              {l.label}
            </a>
          ))}
          <a href="#devis" className="rounded-xl border border-ink/15 px-4 py-2.5 font-semibold hover:border-ink/40">
            Devis gratuit
          </a>
          <a href={company.phoneHref} className="inline-flex items-center gap-2 rounded-xl bg-alert px-4 py-2.5 font-semibold text-white hover:bg-alert-dark">
            <Phone />
            {company.phone}
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a href={company.phoneHref} className="flex h-11 w-11 items-center justify-center rounded-xl bg-alert text-white" aria-label={`Appeler le ${company.phone}`}>
            <Phone />
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="h-[calc(100dvh-4.3rem)] overflow-y-auto bg-white px-5 pt-2 pb-10 lg:hidden">
          <ul className="flex flex-col border-t border-ink/10">
            {links.map((l, i) => (
              <li key={l.href} className="rise border-b border-ink/10" style={{ animationDelay: `${i * 50}ms` }}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-2xl font-bold">
                  {l.label}
                  <span aria-hidden="true" className="text-xl text-blue">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a href={company.phoneHref} className="flex items-center justify-center gap-2 rounded-xl bg-alert px-5 py-4 text-lg font-semibold text-white">
              <Phone /> Urgence : {company.phone}
            </a>
            <a href="#devis" onClick={() => setOpen(false)} className="rounded-xl border border-ink/15 px-5 py-4 text-center text-lg font-semibold">
              Demander un devis gratuit
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
