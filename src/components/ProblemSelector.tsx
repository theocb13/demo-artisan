"use client";

import { useState } from "react";
import { pricing, services, type ServiceId } from "@/lib/data";

// « Quel est le problème ? » : on choisit une panne, on voit tout de suite le prix de départ,
// le délai et ce qu'on fait sur place, puis on passe à l'estimation ou au devis.
export default function ProblemSelector() {
  const [id, setId] = useState<ServiceId>("fuite");
  const s = services.find((x) => x.id === id)!;
  const estimable = id in pricing.jobs;

  const estimate = () => {
    window.dispatchEvent(new CustomEvent("ondin:estimate", { detail: id }));
    document.getElementById("estimer")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="grid border-2 border-ink bg-white lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div role="radiogroup" aria-label="Type de problème" className="grid grid-cols-2 md:grid-cols-3">
        {services.map((x, i) => {
          const active = x.id === id;
          return (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setId(x.id)}
              className={`group relative flex min-h-36 flex-col justify-between gap-4 border-ink/15 p-4 text-left transition-colors md:min-h-44 md:p-5 ${i % 2 ? "border-l-2" : ""} ${i % 3 ? "md:border-l-2" : "md:border-l-0"} ${i > 1 ? "border-t-2" : ""} ${i > 2 ? "md:border-t-2" : "md:border-t-0"} ${active ? "bg-jaune" : "hover:bg-jaune/25"}`}
            >
              <span className="flex items-start justify-between">
                <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter"><path d={x.icon} /></svg>
                <span className="tag text-ink/70">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span>
                <span className="block text-lg leading-tight font-bold">{x.title}</span>
                <span className="tag mt-1 block text-ink/70">{x.from}</span>
              </span>
              {x.urgent && <span className="tag absolute top-4 right-10 bg-alert px-1.5 py-0.5 text-[0.6rem] text-white md:right-12">Urgence</span>}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="flex flex-col gap-6 border-t-2 border-ink bg-ink p-6 text-white md:p-8 lg:border-t-0 lg:border-l-2">
        <p className="tag text-jaune">Fiche intervention · {String(services.indexOf(s) + 1).padStart(2, "0")}</p>
        <h3 className="wide text-3xl md:text-4xl">{s.title}</h3>
        <p className="leading-relaxed text-white/80">{s.text}</p>
        <dl className="grid grid-cols-2 border-2 border-white/20">
          <div className="border-r-2 border-white/20 p-4">
            <dt className="tag text-white/60">Prix</dt>
            <dd className="mt-1 text-xl font-bold text-jaune">{s.from}</dd>
          </div>
          <div className="p-4">
            <dt className="tag text-white/60">Délai</dt>
            <dd className="mt-1 text-xl font-bold">{s.urgent ? "Sous 1 h" : "RDV sous 48 h"}</dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-col gap-2 sm:flex-row">
          {estimable ? (
            <button type="button" onClick={estimate} className="min-h-13 flex-1 bg-jaune px-5 py-3.5 font-bold text-ink uppercase transition-colors hover:bg-white">
              Estimer le prix →
            </button>
          ) : (
            <a href="#devis" className="min-h-13 flex-1 bg-jaune px-5 py-3.5 text-center font-bold text-ink uppercase transition-colors hover:bg-white">
              Devis gratuit →
            </a>
          )}
          {s.urgent && (
            <a href="tel:+33123456789" className="min-h-13 flex-1 border-2 border-white px-5 py-3 text-center font-bold uppercase hover:bg-white hover:text-ink">
              Appeler
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
