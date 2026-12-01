"use client";

import { useState } from "react";
import { services, zones } from "@/lib/data";

type Step = 1 | 2 | 3;

const urgencies = [
  { id: "urgent", label: "Urgent", sub: "Aujourd'hui, ça ne peut pas attendre" },
  { id: "semaine", label: "Cette semaine", sub: "Gênant, mais ça peut attendre un peu" },
  { id: "projet", label: "Projet", sub: "Travaux à planifier, sans urgence" },
] as const;

const homes = ["Maison", "Appartement", "Local professionnel"] as const;
const callbacks = ["Dès que possible", "Matin (8 h – 12 h)", "Après-midi (14 h – 18 h)", "Soir (18 h – 20 h)"] as const;

const field = "w-full rounded-none border-2 border-ink/80 bg-white px-4 py-3 text-base font-normal";
const chip =
  "block h-full rounded-none border border-ink/10 bg-white px-4 py-3.5 text-left transition-colors peer-checked:border-blue peer-checked:bg-blue/5 peer-checked:ring-1 peer-checked:ring-blue peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue hover:border-ink/30";

export default function QuoteForm() {
  const [step, setStep] = useState<Step>(1);
  const [done, setDone] = useState(false);
  const [f, setF] = useState({
    service: "",
    urgency: "",
    home: homes[0] as string,
    city: zones[0].name,
    details: "",
    name: "",
    phone: "",
    email: "",
    callback: callbacks[0] as string,
  });
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));

  const service = services.find((s) => s.id === f.service);
  const urgency = urgencies.find((u) => u.id === f.urgency);

  const reset = () => {
    setStep(1);
    setDone(false);
    setF({ service: "", urgency: "", home: homes[0], city: zones[0].name, details: "", name: "", phone: "", email: "", callback: callbacks[0] });
  };

  if (done && service && urgency) {
    return (
      <div className="rounded-none bg-white p-8 border-2 border-ink md:p-12" role="status" aria-live="polite">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue text-white">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <h3 className="font-display text-3xl font-extrabold tracking-tight">Demande reçue, {f.name.split(" ")[0]} !</h3>
          <p className="text-lg leading-relaxed text-muted">
            {service.title} à {f.city}.{" "}
            {urgency.id === "urgent" ? (
              <>Vous seriez rappelé <strong className="text-ink">dans les 15 minutes</strong> au {f.phone}.</>
            ) : (
              <>Vous seriez rappelé au {f.phone} ({f.callback.toLowerCase()}) pour convenir d&apos;une visite.</>
            )}
          </p>
          <p className="rounded-none bg-mist px-4 py-3 text-sm text-muted">Démonstration : aucune demande n&apos;a été envoyée.</p>
          <button type="button" onClick={reset} className="min-h-12 rounded-none border border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-white">
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  const labels = ["Votre besoin", "Votre logement", "Vos coordonnées"];

  return (
    <div className="rounded-none bg-white p-5 border-2 border-ink md:p-10">
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Étapes de la demande">
        {labels.map((label, i) => {
          const n = (i + 1) as Step;
          const active = n === step;
          return (
            <li key={label} className="flex flex-col gap-2">
              <span className={`h-1.5 rounded-full ${n <= step ? "bg-blue" : "bg-mist"}`} />
              <span className={`text-xs font-medium md:text-sm ${active ? "text-ink" : "text-muted"}`} aria-current={active ? "step" : undefined}>
                <span className="hidden sm:inline">{n}. </span>
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep(2);
          }}
          className="flex flex-col gap-8"
        >
          <fieldset>
            <legend className="mb-4 font-display text-2xl font-bold">De quoi avez-vous besoin ?</legend>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <label key={s.id} className="cursor-pointer">
                  <input type="radio" name="service" required={i === 0} value={s.id} checked={f.service === s.id} onChange={() => set("service", s.id)} className="peer sr-only" />
                  <span className={`${chip} flex items-center gap-3`}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-blue"><path d={s.icon} /></svg>
                    <span className="font-semibold">{s.title}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-4 font-display text-2xl font-bold">C&apos;est urgent ?</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {urgencies.map((u, i) => (
                <label key={u.id} className="cursor-pointer">
                  <input type="radio" name="urgency" required={i === 0} value={u.id} checked={f.urgency === u.id} onChange={() => set("urgency", u.id)} className="peer sr-only" />
                  <span className={chip}>
                    <span className="flex items-center gap-2 font-semibold">
                      {u.id === "urgent" && <span aria-hidden="true" className="size-2 rounded-full bg-alert" />}
                      {u.label}
                    </span>
                    <span className="text-sm text-muted">{u.sub}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          {f.urgency === "urgent" && (
            <p className="rounded-none bg-alert-soft p-4 text-[15px] leading-relaxed">
              <strong>Fuite importante ?</strong> Coupez l&apos;arrivée d&apos;eau au compteur en attendant. <strong>Odeur de gaz ?</strong> Quittez le logement et appelez l&apos;urgence sécurité gaz au 0 800 47 33 33.
            </p>
          )}
          <button type="submit" className="min-h-12 self-start rounded-none bg-blue px-7 py-3.5 font-semibold text-white hover:bg-blue-dark">
            Continuer
          </button>
        </form>
      )}

      {step === 2 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep(3);
          }}
          className="flex flex-col gap-6"
        >
          <fieldset>
            <legend className="mb-4 font-display text-2xl font-bold">Votre logement</legend>
            <div className="flex flex-wrap gap-2">
              {homes.map((h) => (
                <label key={h} className="cursor-pointer">
                  <input type="radio" name="home" value={h} checked={f.home === h} onChange={() => set("home", h)} className="peer sr-only" />
                  <span className="block rounded-none border-2 border-ink/80 px-4 py-2.5 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue hover:border-ink/40">
                    {h}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Commune
            <select value={f.city} onChange={(e) => set("city", e.target.value)} className={field}>
              {zones.map((z) => (
                <option key={z.name} value={z.name}>{z.name} ({z.cp})</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Décrivez la situation
            <textarea
              required
              rows={4}
              value={f.details}
              onChange={(e) => set("details", e.target.value)}
              placeholder={service?.id === "chauffe-eau" ? "Ex. : ballon de 200 L de 12 ans, plus d'eau chaude depuis ce matin…" : "Ex. : fuite sous l'évier de la cuisine depuis hier soir…"}
              className={field}
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setStep(1)} className="min-h-12 rounded-none border-2 border-ink/80 px-6 py-3 font-semibold hover:border-ink/40">
              Retour
            </button>
            <button type="submit" className="min-h-12 rounded-none bg-blue px-7 py-3.5 font-semibold text-white hover:bg-blue-dark">
              Continuer
            </button>
          </div>
        </form>
      )}

      {step === 3 && service && urgency && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="grid gap-8 lg:grid-cols-[1fr_320px]"
        >
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 font-display text-2xl font-bold">Comment vous joindre ?</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Prénom et nom
                <input required autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} className={field} />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Téléphone
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  pattern="[0-9\s+.\-]{10,}"
                  title="Un numéro de téléphone valide, par exemple 06 12 34 56 78"
                  value={f.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={field}
                />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Email <span className="font-normal text-muted">(facultatif, pour recevoir le devis)</span>
              <input type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={field} />
            </label>
            {urgency.id !== "urgent" && (
              <label className="flex flex-col gap-2 text-sm font-medium">
                Quand vous rappeler ?
                <select value={f.callback} onChange={(e) => set("callback", e.target.value)} className={field}>
                  {callbacks.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}
            <p className="text-xs leading-relaxed text-muted">Vos coordonnées servent uniquement à traiter votre demande. Démonstration : rien n&apos;est envoyé.</p>
            <button type="button" onClick={() => setStep(2)} className="min-h-12 self-start rounded-none border-2 border-ink/80 px-6 py-3 font-semibold hover:border-ink/40">
              Retour
            </button>
          </fieldset>
          <aside className="flex flex-col gap-4 self-start rounded-none bg-paper p-6" aria-label="Récapitulatif">
            <p className="text-sm font-semibold tracking-wide text-blue uppercase">Votre demande</p>
            <dl className="flex flex-col gap-3 text-[15px]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Besoin</dt><dd className="text-right font-medium">{service.title}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Urgence</dt><dd className="font-medium">{urgency.label}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Logement</dt><dd className="font-medium">{f.home}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Commune</dt><dd className="text-right font-medium">{f.city}</dd></div>
            </dl>
            <button type="submit" className={`mt-2 min-h-12 rounded-none px-6 py-3 font-semibold text-white ${urgency.id === "urgent" ? "bg-alert hover:bg-alert-dark" : "bg-blue hover:bg-blue-dark"}`}>
              {urgency.id === "urgent" ? "Être rappelé en urgence" : "Envoyer ma demande"}
            </button>
            <p className="text-xs text-muted">Devis gratuit et sans engagement.</p>
          </aside>
        </form>
      )}
    </div>
  );
}
