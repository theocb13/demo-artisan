"use client";

import { useEffect, useState } from "react";
import { company } from "@/lib/data";

const links = [
  { href: "#probleme", label: "Dépannage" },
  { href: "#estimer", label: "Estimer" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#zone", label: "Zone" },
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
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-white">
        <ul className="tag mx-auto flex max-w-7xl items-center justify-center gap-x-6 gap-y-1 overflow-hidden px-5 py-2 whitespace-nowrap md:justify-between md:px-8">
          <li className="hidden md:block">Assurance décennale</li>
          <li className="hidden sm:block">Artisan RGE</li>
          <li>Devis gratuit · prix annoncé avant travaux</li>
          <li className="hidden lg:block"><span className="text-jaune">★ 4,9/5</span> · 127 avis</li>
        </ul>
      </div>
      <div className="border-b-2 border-ink bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-stretch justify-between gap-4 px-5 md:px-8">
          <a href="#top" className="flex items-center gap-3 py-3" aria-label={`${company.fullName}, retour en haut de page`}>
            <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center bg-jaune text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5s7 7.6 7 12.7a7 7 0 0 1-14 0C5 10.1 12 2.5 12 2.5Z" /></svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="wide text-2xl md:text-[1.7rem]">{company.name}</span>
              <span className="tag mt-1 text-muted">{company.trade}</span>
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden items-stretch text-[15px] font-semibold lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="flex items-center border-l-2 border-ink/10 px-5 uppercase hover:bg-jaune">
                {l.label}
              </a>
            ))}
            <a href={company.phoneHref} className="flex items-center gap-2 border-l-2 border-ink bg-jaune px-5 font-bold hover:bg-ink hover:text-jaune">
              <Phone />
              <span className="font-mono tabular-nums">{company.phone}</span>
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a href={company.phoneHref} className="flex h-11 items-center gap-2 bg-jaune px-3 font-bold" aria-label={`Appeler le ${company.phone}`}>
              <Phone /> <span className="tag">Appeler</span>
            </a>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center border-2 border-ink"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="h-[calc(100dvh-6.5rem)] overflow-y-auto border-b-2 border-ink bg-paper px-5 pt-2 pb-10 lg:hidden">
          <ul className="flex flex-col border-t-2 border-ink">
            {links.map((l, i) => (
              <li key={l.href} className="rise border-b-2 border-ink/15" style={{ animationDelay: `${i * 50}ms` }}>
                <a href={l.href} onClick={() => setOpen(false)} className="wide flex items-center justify-between py-5 text-3xl">
                  {l.label}
                  <span aria-hidden="true" className="text-xl text-blue">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a href={company.phoneHref} className="flex items-center justify-center gap-2 bg-jaune px-5 py-4 text-lg font-bold">
              <Phone /> Urgence : {company.phone}
            </a>
            <a href="#devis" onClick={() => setOpen(false)} className="border-2 border-ink px-5 py-4 text-center text-lg font-bold">
              Demander un devis gratuit
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
