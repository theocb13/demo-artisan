"use client";

import { useId, useMemo, useState } from "react";
import { company, zones } from "@/lib/data";

// Position approximative des communes sur le plan (x, y dans un repère 600 × 420).
const pos: Record<string, [number, number]> = {
  Toulon: [300, 222],
  "La Seyne-sur-Mer": [255, 256],
  "La Valette-du-Var": [362, 206],
  "La Garde": [374, 230],
  "Le Pradet": [382, 258],
  "Six-Fours-les-Plages": [214, 268],
  "Sanary-sur-Mer": [180, 238],
  Ollioules: [228, 208],
  "Saint-Mandrier-sur-Mer": [300, 286],
  "La Crau": [430, 196],
  Hyères: [482, 236],
  Carqueiranne: [428, 270],
  "Solliès-Pont": [402, 148],
  Bandol: [136, 216],
  "Le Revest-les-Eaux": [300, 164],
};

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[-'\s]+/g, " ")
    .trim();

export default function ZoneChecker() {
  const id = useId();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const matches = useMemo(() => {
    const q = norm(query);
    if (q.length < 2) return [];
    return zones.filter((z) => norm(z.name).includes(q) || z.cp.startsWith(q)).slice(0, 5);
  }, [query]);

  const zone = zones.find((z) => z.name === selected);
  const notFound = norm(query).length >= 3 && matches.length === 0 && !zone;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
      <div className="flex flex-col gap-5">
        <label htmlFor={id} className="font-display text-xl font-bold">
          Votre commune ou code postal
        </label>
        <div className="relative">
          <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            id={id}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
            }}
            placeholder="Ex. : La Garde ou 83130"
            autoComplete="address-level2"
            aria-describedby={`${id}-hint`}
            className="min-h-14 w-full rounded-2xl border border-ink/15 bg-white pr-4 pl-12 text-lg"
          />
        </div>
        <p id={`${id}-hint`} className="sr-only">Les communes correspondantes s&apos;affichent sous le champ.</p>

        {!zone && matches.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Communes correspondantes">
            {matches.map((m) => (
              <li key={m.name}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(m.name);
                    setQuery(m.name);
                  }}
                  className="min-h-11 rounded-full border border-ink/15 bg-white px-4 py-2 font-medium hover:border-blue hover:text-blue"
                >
                  {m.name} <span className="text-muted">({m.cp})</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div aria-live="polite">
          {zone && (
            <div className="flex flex-col gap-3 rounded-2xl bg-green-50 p-5 ring-1 ring-green-700/20">
              <p className="flex items-center gap-2 font-display text-xl font-bold text-green-800">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                Oui, on intervient à {zone.name}
              </p>
              <dl className="grid grid-cols-2 gap-3 text-[15px]">
                <div><dt className="text-muted">Arrivée en urgence</dt><dd className="font-display text-2xl font-bold">~ {zone.delay} min</dd></div>
                <div><dt className="text-muted">Déplacement</dt><dd className="font-display text-2xl font-bold">{zone.fee} €</dd></div>
              </dl>
              <a href={company.phoneHref} className="mt-1 inline-flex w-fit items-center gap-2 rounded-xl bg-alert px-5 py-3 font-semibold text-white hover:bg-alert-dark">
                Appeler maintenant
              </a>
            </div>
          )}
          {notFound && (
            <p className="rounded-2xl bg-alert-soft p-5 text-[15px] leading-relaxed">
              Cette commune n&apos;est pas dans notre zone habituelle. Appelez-nous au{" "}
              <a href={company.phoneHref} className="font-semibold underline">{company.phone}</a> : pour des travaux planifiés, on se déplace souvent plus loin.
            </p>
          )}
        </div>

        <p className="text-sm text-muted">{zones.length} communes desservies autour de {company.city}, de Bandol à Hyères.</p>
      </div>

      <figure className="overflow-hidden rounded-3xl bg-mist">
        <svg viewBox="0 0 600 420" className="block h-auto w-full" role="img" aria-label="Carte schématique de la zone d'intervention autour de Toulon">
          <rect width="600" height="420" fill="#e3e9f0" />
          {/* mer */}
          <path d="M0 250 C60 240 110 262 160 252 C200 300 250 290 270 300 C290 320 330 318 350 290 C390 300 420 300 450 290 C480 300 520 280 600 290 V420 H0Z" fill="#c9dbf2" />
          <text x="300" y="380" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="13" fontWeight="600" letterSpacing="3" fill="#4a5869">MER MÉDITERRANÉE</text>
          {/* anneaux de délai */}
          <circle cx="300" cy="222" r="200" fill="#1c58c9" fillOpacity="0.05" stroke="#1c58c9" strokeOpacity="0.25" strokeDasharray="4 6" />
          <circle cx="300" cy="222" r="130" fill="#1c58c9" fillOpacity="0.07" stroke="#1c58c9" strokeOpacity="0.3" strokeDasharray="4 6" />
          <circle cx="300" cy="222" r="70" fill="#1c58c9" fillOpacity="0.1" stroke="#1c58c9" strokeOpacity="0.35" strokeDasharray="4 6" />
          <g fontFamily="ui-sans-serif, system-ui" fontSize="11" fontWeight="600" fill="#15449d">
            <text x="300" y="146">≈ 30 min</text>
            <text x="300" y="86">≈ 45 min</text>
            <text x="300" y="16">≈ 60 min</text>
          </g>
          {/* communes */}
          {zones.map((z) => {
            const [x, y] = pos[z.name];
            const on = z.name === selected;
            const main = z.name === company.city;
            return (
              <g key={z.name}>
                {on && <circle cx={x} cy={y} r="16" fill="#c2410c" opacity="0.2" />}
                <circle cx={x} cy={y} r={main ? 8 : on ? 7 : 4.5} fill={on ? "#c2410c" : main ? "#0d1f33" : "#1c58c9"} stroke="#fff" strokeWidth="2" />
                {(main || on) && (
                  <text x={x} y={y - 14} textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="13" fontWeight="700" fill="#0d1f33">
                    {z.name}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <figcaption className="flex flex-wrap gap-x-5 gap-y-1 px-5 py-3 text-sm text-muted">
          <span>Carte schématique</span>
          <span>Délais moyens d&apos;arrivée en urgence</span>
        </figcaption>
      </figure>
    </div>
  );
}
