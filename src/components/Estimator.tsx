"use client";

import { useEffect, useState } from "react";
import { pricing, zones } from "@/lib/data";

type Job = keyof typeof pricing.jobs;
type Moment = keyof typeof pricing.surcharge;

const moments: { id: Moment; label: string; sub: string }[] = [
  { id: "jour", label: "En journée", sub: "Lun – sam, 7 h – 19 h" },
  { id: "soir", label: "En soirée", sub: "19 h – 22 h · +50 %" },
  { id: "dimanche", label: "Dimanche, férié", sub: "7 h – 22 h · +75 %" },
];

const euros = (n: number) => `${Math.round(n / 5) * 5} €`;

const card =
  "block h-full rounded-none border-2 border-ink bg-white px-4 py-3.5 text-left transition-colors peer-checked:bg-jaune peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue hover:bg-jaune/30";

export default function Estimator() {
  const [job, setJob] = useState<Job>("fuite");
  const [moment, setMoment] = useState<Moment>("jour");
  const [zone, setZone] = useState(zones[0].name);

  // Pré-sélection depuis le sélecteur de problème (« Estimer précisément »).
  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id in pricing.jobs) setJob(id as Job);
    };
    window.addEventListener("ondin:estimate", on);
    return () => window.removeEventListener("ondin:estimate", on);
  }, []);

  const j = pricing.jobs[job];
  const z = zones.find((x) => x.name === zone)!;
  const k = 1 + pricing.surcharge[moment];
  const min = z.fee + j.min * k;
  const max = z.fee + j.max * k;

  return (
    <div className="grid overflow-hidden rounded-none border-2 border-ink bg-white lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="flex flex-col gap-8 p-6 md:p-10">
        <fieldset>
          <legend className="mb-3 tag text-muted">1. Votre problème</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(Object.keys(pricing.jobs) as Job[]).map((id) => (
              <label key={id} className="cursor-pointer">
                <input type="radio" name="job" className="peer sr-only" checked={job === id} onChange={() => setJob(id)} />
                <span className={card}>
                  <span className="block font-semibold">{pricing.jobs[id].label}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 tag text-muted">2. Quand ?</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {moments.map((m) => (
              <label key={m.id} className="cursor-pointer">
                <input type="radio" name="moment" className="peer sr-only" checked={moment === m.id} onChange={() => setMoment(m.id)} />
                <span className={card}>
                  <span className="block font-semibold">{m.label}</span>
                  <span className="text-sm text-muted">{m.sub}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex flex-col gap-3">
          <span className="tag text-muted">3. Votre commune</span>
          <select value={zone} onChange={(e) => setZone(e.target.value)} className="min-h-12 rounded-none border-2 border-ink/80 bg-white px-4 text-base">
            {zones.map((x) => (
              <option key={x.name} value={x.name}>
                {x.name} ({x.cp})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-5 bg-ink p-6 text-white md:p-10" aria-live="polite">
        <p className="tag text-sky">Estimation · prix TTC</p>
        <p className="wide text-5xl tabular-nums text-jaune">
          {euros(min)} <span className="text-white/60">–</span> {euros(max)}
        </p>
        <p className="text-white/80">{j.hint}</p>
        <dl className="flex flex-col gap-2.5 border-t border-white/15 pt-5 text-[15px]">
          <div className="flex justify-between gap-4"><dt className="text-white/70">Déplacement</dt><dd className="font-semibold">{z.fee} €</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-white/70">Majoration</dt><dd className="font-semibold">{pricing.surcharge[moment] ? `+${pricing.surcharge[moment] * 100} %` : "Aucune"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-white/70">Arrivée en urgence</dt><dd className="font-semibold">~ {z.delay} min</dd></div>
        </dl>
        <p className="text-xs leading-relaxed text-white/70">
          Prix TTC indicatifs (TVA 10 %). Le prix ferme est toujours annoncé sur place, avant de commencer. Déplacement déduit si vous acceptez la réparation.
        </p>
        <a href="#devis" className="mt-auto rounded-none bg-jaune px-6 py-4 text-center font-bold text-ink uppercase transition-colors hover:bg-white">
          Demander ce dépannage
        </a>
      </div>
    </div>
  );
}
