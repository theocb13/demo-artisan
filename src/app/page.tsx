import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Availability from "@/components/Availability";
import ProblemSelector from "@/components/ProblemSelector";
import Estimator from "@/components/Estimator";
import ZoneChecker from "@/components/ZoneChecker";
import QuoteForm from "@/components/QuoteForm";
import { company, faq, photos, reviews, steps, zones } from "@/lib/data";

const trust = [
  { title: "Prix annoncé avant", text: "Aucune surprise sur la facture", icon: "M12 3v18M17 7.5C17 5.6 14.8 4.5 12 4.5S7 5.6 7 7.5s2 2.7 5 3.5 5 1.6 5 3.5-2.2 3-5 3-5-1.1-5-3" },
  { title: "Garantie décennale", text: "Assurance pour tous les travaux", icon: "M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3 9 2 2 4-4" },
  { title: "Toutes marques", text: "Chaudières, ballons, robinetterie", icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4L15 12l-3-3 2.7-2.7Z" },
  { title: "7j/7, 7 h – 22 h", text: "Urgences le soir et le week-end", icon: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" },
];

const fixedPrices = [
  { label: "Entretien annuel de chaudière gaz", price: "119 €", note: "attestation incluse" },
  { label: "Remplacement de mitigeur", price: "129 €", note: "posé, hors fourniture" },
  { label: "Débouchage WC ou évier", price: "99 €", note: "en journée" },
  { label: "Recherche de fuite non destructive", price: "190 €", note: "caméra thermique, rapport pour l'assurance" },
  { label: "Chauffe-eau électrique 200 L", price: "dès 890 €", note: "fourni, posé, ancien repris" },
];

const stats = [
  { value: `${company.founded}`, label: "Création de l'entreprise" },
  { value: "3", label: "Techniciens qualifiés" },
  { value: "2 400", label: "Interventions par an" },
  { value: "4,9/5", label: "Note moyenne (fictive)" },
];

const gallery = [
  { ...photos.salleDeBain, ref: "CH-0412", title: "Salle de bain complète", where: "Toulon, Mourillon", time: "8 jours" },
  { ...photos.evier, ref: "DP-1187", title: "Remplacement de siphon", where: "La Garde", time: "45 min" },
  { ...photos.vanne, ref: "DP-1203", title: "Mise en pression d'un circuit", where: "La Valette", time: "2 h" },
  { ...photos.chantier, ref: "CH-0398", title: "Réseau neuf en rénovation", where: "Hyères", time: "3 jours" },
  { ...photos.robinet, ref: "DP-1219", title: "Remplacement de robinetterie", where: "Six-Fours", time: "1 h" },
];

const ratings = [
  { stars: 5, pct: 91 },
  { stars: 4, pct: 7 },
  { stars: 3, pct: 2 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Plumber", "HVACBusiness"],
  name: `${company.fullName} (démo)`,
  description: "Site de démonstration d'un artisan plombier chauffagiste fictif, réalisé par Théo, développeur web freelance.",
  url: company.url,
  image: `${photos.hero.src}?w=1200&q=70&auto=format`,
  telephone: "+33123456789",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    postalCode: company.postalCode,
    addressLocality: company.city,
    addressCountry: "FR",
  },
  areaServed: zones.map((z) => ({ "@type": "City", name: z.name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => `https://schema.org/${d}`),
    opens: "07:00",
    closes: "22:00",
  },
};

function Icon({ d, size = 24, className = "" }: { d: string; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

const phoneIcon =
  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z";

function Head({ n, label, title, text, id, dark = false }: { n: string; label: string; title: React.ReactNode; text?: string; id?: string; dark?: boolean }) {
  return (
    <div className="reveal mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
      <div className="flex flex-col gap-4 md:col-span-8">
        <p className={`tag flex items-center gap-3 ${dark ? "text-jaune" : "text-blue"}`}>
          <span className={`px-1.5 py-0.5 ${dark ? "bg-jaune text-ink" : "bg-ink text-jaune"}`}>{n}</span>
          {label}
        </p>
        <h2 id={id} className="wide text-[2.4rem] md:text-[4rem]">{title}</h2>
      </div>
      {text && <p className={`text-lg md:col-span-4 ${dark ? "text-white/75" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Header />

      <main id="top">
        {/* Héros */}
        <section className="blueprint border-b-2 border-ink">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-14 md:px-8 md:pt-16 md:pb-20 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-7 lg:col-span-7">
              <p className="tag rise flex flex-wrap gap-2">
                {["Toulon", "La Seyne", "La Garde", "Hyères", "+ 11 communes"].map((c) => (
                  <span key={c} className="border-2 border-ink bg-white px-2 py-1">{c}</span>
                ))}
              </p>
              <h1 className="wide rise text-[clamp(2.9rem,10.5vw,6.4rem)]" style={{ animationDelay: "80ms" }}>
                Fuite ?<br />
                Panne ?<br />
                <span className="bg-jaune px-2 box-decoration-clone">On arrive.</span>
              </h1>
              <p className="rise max-w-xl text-lg leading-relaxed text-muted md:text-xl" style={{ animationDelay: "160ms" }}>
                Plombier chauffagiste à {company.city} depuis {company.founded}. Prix annoncé avant de toucher à quoi que ce soit, technicien chez vous en moins d&apos;une heure en cas d&apos;urgence.
              </p>
              <div className="rise flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
                <a href={company.phoneHref} className="inline-flex min-h-16 items-center justify-center gap-3 border-2 border-ink bg-jaune px-7 text-lg font-bold uppercase transition-colors hover:bg-ink hover:text-jaune">
                  <Icon d={phoneIcon} size={22} />
                  <span className="font-mono tabular-nums">{company.phone}</span>
                </a>
                <a href="#estimer" className="inline-flex min-h-16 items-center justify-center border-2 border-ink bg-white px-7 text-lg font-bold uppercase transition-colors hover:bg-ink hover:text-white">
                  Estimer mon prix
                </a>
              </div>
              <div className="rise" style={{ animationDelay: "320ms" }}>
                <Availability />
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden border-2 border-ink bg-mist">
                <Image src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <span className="tag absolute top-[18%] left-2 border-2 border-ink bg-white px-2 py-1 lg:-left-6">↳ Camion équipé</span>
              <span className="tag absolute top-[46%] right-2 border-2 border-ink bg-white px-2 py-1 lg:-right-5">Pièces en stock ↲</span>
              <div className="absolute -bottom-5 left-4 border-2 border-ink bg-ink px-5 py-4 text-white md:-left-6">
                <span className="wide block text-4xl text-jaune">~35 min</span>
                <span className="tag text-white/70">Délai moyen en urgence</span>
              </div>
            </div>
          </div>

          <ul className="mx-auto grid max-w-7xl border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4 xl:border-x-2">
            {trust.map((t, i) => (
              <li key={t.title} className={`flex items-center gap-4 bg-paper px-5 py-5 md:px-6 ${i ? "border-t-2 border-ink sm:border-t-0" : ""} ${i % 2 ? "sm:border-l-2" : ""} ${i === 2 ? "sm:border-t-2 lg:border-t-0 lg:border-l-2" : ""} ${i === 3 ? "sm:border-t-2 lg:border-t-0" : ""}`}>
                <span className="flex size-11 shrink-0 items-center justify-center bg-ink text-jaune">
                  <Icon d={t.icon} size={22} />
                </span>
                <span>
                  <strong className="block font-bold uppercase">{t.title}</strong>
                  <span className="text-sm text-muted">{t.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Problème */}
        <section id="probleme" aria-labelledby="probleme-titre" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Head n="01" id="probleme-titre" label="Dépannage & travaux" title="Quel est le problème ?" text="Choisissez votre panne : prix de départ, délai et ce qu'on fait sur place s'affichent tout de suite." />
          <ProblemSelector />
        </section>

        {/* Estimer */}
        <section id="estimer" aria-labelledby="estimer-titre" className="blueprint border-y-2 border-ink">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <Head n="02" id="estimer-titre" label="Estimateur" title={<>Votre prix en <span className="bg-jaune px-1">3 clics</span>.</>} text="Nos prix sont publiés. Sur place, le prix ferme est toujours annoncé avant de commencer." />
            <Estimator />
          </div>
        </section>

        {/* Tarifs */}
        <section id="tarifs" aria-labelledby="tarifs-titre" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Head n="03" id="tarifs-titre" label="Tarifs publics" title="Prix fixes, toute l'année." text={`Main-d'œuvre : 55 €/h. Déplacement : 39 € à ${company.city}, déduit si vous acceptez la réparation. TTC, TVA 10 %.`} />
          <table className="w-full border-2 border-ink bg-white">
            <caption className="sr-only">Tarifs fixes</caption>
            <thead className="bg-ink text-left text-white">
              <tr>
                <th scope="col" className="tag px-4 py-3 font-medium">Réf.</th>
                <th scope="col" className="tag px-4 py-3 font-medium">Prestation</th>
                <th scope="col" className="tag hidden px-4 py-3 font-medium md:table-cell">Détail</th>
                <th scope="col" className="tag px-4 py-3 text-right font-medium">Prix TTC</th>
              </tr>
            </thead>
            <tbody>
              {fixedPrices.map((p, i) => (
                <tr key={p.label} className="border-t-2 border-ink/10 transition-colors hover:bg-jaune/30">
                  <td className="tag px-4 py-4 text-muted">T-{String(i + 1).padStart(2, "0")}</td>
                  <td className="px-4 py-4 font-semibold">
                    {p.label}
                    <span className="block text-sm font-normal text-muted md:hidden">{p.note}</span>
                  </td>
                  <td className="hidden px-4 py-4 text-muted md:table-cell">{p.note}</td>
                  <td className="px-4 py-4 text-right font-mono text-lg font-bold whitespace-nowrap">{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Méthode */}
        <section aria-labelledby="methode-titre" className="bg-ink text-white">
          <div className="hazard h-3" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <Head n="04" id="methode-titre" label="Comment ça marche" title="Zéro mauvaise surprise." dark />
            <ol className="grid border-2 border-white/20 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className={`reveal relative flex flex-col gap-3 p-6 md:p-7 ${i ? "border-t-2 border-white/20 md:border-t-0" : ""} ${i % 2 ? "md:border-l-2" : ""} ${i > 1 ? "md:border-t-2 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-2" : ""}`}>
                  <span className="wide text-7xl text-jaune">{i + 1}</span>
                  <h3 className="text-2xl font-bold uppercase">{s.title}</h3>
                  <p className="leading-relaxed text-white/75">{s.text}</p>
                  {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-8 right-6 hidden text-2xl text-jaune lg:block">→</span>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Zone */}
        <section id="zone" aria-labelledby="zone-titre" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Head n="05" id="zone-titre" label="Zone d'intervention" title="On vient chez vous ?" text="Tapez votre commune : délai d'arrivée et frais de déplacement s'affichent tout de suite." />
          <ZoneChecker />
        </section>

        {/* L'artisan */}
        <section aria-labelledby="artisan-titre" className="border-y-2 border-ink bg-white">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="relative min-h-[420px] border-b-2 border-ink lg:border-r-2 lg:border-b-0">
              <Image src={photos.sdb.src} alt={photos.sdb.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <span className="tag absolute top-4 left-4 bg-jaune px-2 py-1">{company.founder} · fondateur</span>
            </div>
            <div className="reveal flex flex-col gap-6 px-5 py-14 md:px-12 md:py-20">
              <p className="tag flex items-center gap-3 text-blue"><span className="bg-ink px-1.5 py-0.5 text-jaune">06</span>L&apos;artisan</p>
              <h2 id="artisan-titre" className="wide text-[2.4rem] md:text-5xl">Une entreprise locale, pas une plateforme.</h2>
              <p className="text-lg leading-relaxed text-muted">
                {company.founder} a créé {company.fullName} en {company.founded} après quinze ans en entreprise de chauffage. Trois techniciens salariés interviennent dans toute l&apos;aire toulonnaise, avec des camions équipés pour régler la plupart des pannes dès la première visite.
              </p>
              <p className="text-lg leading-relaxed text-muted">Pas de centre d&apos;appels ni de sous-traitance : la personne qui vous répond est celle qui vient chez vous.</p>
              <p className="text-sm text-muted">{company.founder} et son équipe sont des personnages fictifs.</p>
              <dl className="grid grid-cols-2 border-2 border-ink">
                {stats.map((s, i) => (
                  <div key={s.label} className={`flex flex-col-reverse justify-end p-4 ${i % 2 ? "border-l-2 border-ink" : ""} ${i > 1 ? "border-t-2 border-ink" : ""}`}>
                    <dt className="tag mt-1 text-muted">{s.label}</dt>
                    <dd className="wide text-4xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Réalisations */}
        <section aria-labelledby="realisations-titre" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Head n="07" id="realisations-titre" label="Fiches chantier" title="Du dépannage au chantier complet." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <li key={g.src} className={`reveal group flex flex-col border-2 border-ink bg-white ${i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`}>
                <div className={`relative overflow-hidden border-b-2 border-ink bg-mist ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/3]"}`}>
                  <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="tag absolute top-3 left-3 bg-ink px-2 py-1 text-jaune">{g.ref}</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                  <h3 className="font-bold uppercase">{g.title}</h3>
                  <p className="tag text-muted">{g.where} · {g.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Avis */}
        <section id="avis" aria-labelledby="avis-titre" className="blueprint border-y-2 border-ink">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <Head n="08" id="avis-titre" label="Avis clients" title="Appelés un jour de galère." text="Avis fictifs, rédigés pour la démonstration." />
            <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
              <div className="flex flex-col gap-4 border-2 border-ink bg-ink p-6 text-white">
                <p className="wide text-7xl text-jaune">4,9</p>
                <p className="tag text-white/70">sur 5 · 127 avis</p>
                <ul className="flex flex-col gap-2">
                  {ratings.map((r) => (
                    <li key={r.stars} className="flex items-center gap-3">
                      <span className="tag w-6">{r.stars}★</span>
                      <span className="h-2.5 flex-1 bg-white/15"><span className="block h-full bg-jaune" style={{ width: `${r.pct}%` }} /></span>
                      <span className="tag w-9 text-right text-white/70">{r.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="grid gap-4 md:grid-cols-3">
                {reviews.map((r) => (
                  <li key={r.name} className="reveal flex flex-col gap-4 border-2 border-ink bg-white p-6">
                    <span role="img" aria-label="5 étoiles sur 5" className="tracking-[0.2em] text-ink">★★★★★</span>
                    <blockquote className="text-lg leading-relaxed">« {r.text} »</blockquote>
                    <p className="mt-auto border-t-2 border-ink/10 pt-4">
                      <span className="block font-bold">{r.name} · {r.city}</span>
                      <span className="tag text-muted">{r.job}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Devis */}
        <section id="devis" aria-labelledby="devis-titre" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Head n="09" id="devis-titre" label="Devis gratuit" title="Décrivez, on rappelle." text="En urgence, rappel sous 15 minutes. Pour un projet, sous 24 h ouvrées." />
          <QuoteForm />
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-titre" className="border-t-2 border-ink bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col gap-4">
              <p className="tag flex items-center gap-3 text-blue"><span className="bg-ink px-1.5 py-0.5 text-jaune">10</span>Questions fréquentes</p>
              <h2 id="faq-titre" className="wide text-[2.4rem] md:text-5xl">Avant d&apos;appeler.</h2>
            </div>
            <div className="border-t-2 border-ink">
              {faq.map((f, i) => (
                <details key={f.q} className="group border-b-2 border-ink">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 py-5 text-lg font-bold">
                    <span className="tag text-muted">Q{i + 1}</span>
                    <span className="flex-1">{f.q}</span>
                    <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center bg-jaune text-xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-6 pl-10 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Urgence */}
        <section className="bg-jaune">
          <div className="hazard h-4" aria-hidden="true" />
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8">
            <h2 className="wide text-[2.4rem] sm:text-5xl md:text-7xl">Une fuite ?<br />N&apos;attendez pas.</h2>
            <a href={company.phoneHref} className="inline-flex min-h-16 items-center gap-3 border-2 border-ink bg-ink px-7 text-xl font-bold text-jaune hover:bg-white hover:text-ink">
              <Icon d={phoneIcon} size={22} />
              <span className="font-mono tabular-nums">{company.phone}</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-20 text-white md:pb-0">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-16 pb-10 md:grid-cols-3 md:px-8">
          <div className="flex flex-col gap-3">
            <p className="wide text-4xl">{company.name}<span className="text-jaune">.</span></p>
            <p className="max-w-xs text-white/70">Plomberie et chauffage à {company.city} et dans l&apos;aire toulonnaise depuis {company.founded}.</p>
          </div>
          <div className="tag flex flex-col gap-2 text-white/80">
            <p className="text-jaune">Urgences 7j/7 · 7 h – 22 h</p>
            <a href={company.phoneHref} className="hover:text-jaune">{company.phone}</a>
            <a href={`mailto:${company.email}`} className="normal-case hover:text-jaune">{company.email}</a>
            <span className="normal-case">{company.address}</span>
          </div>
          <ul className="tag flex flex-col gap-2 text-white/80">
            {[["#probleme", "Dépannage"], ["#estimer", "Estimateur"], ["#tarifs", "Tarifs"], ["#zone", "Zone d'intervention"], ["#devis", "Devis gratuit"]].map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-jaune">{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 border-t-2 border-white/15 py-8 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-bold text-white">Site de démonstration réalisé par <a href="https://theo-dev-silk.vercel.app" className="underline underline-offset-4">Théo</a></strong>, développeur web freelance. {company.fullName} est une entreprise fictive : adresse, téléphone, SIRET et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-white">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-white/60">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-white">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Barre d'appel mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto] border-t-2 border-ink md:hidden">
        <a href={company.phoneHref} className="flex min-h-14 items-center justify-center gap-2 bg-jaune font-bold uppercase">
          <Icon d={phoneIcon} size={18} /> <span className="font-mono">{company.phone}</span>
        </a>
        <a href="#devis" className="flex min-h-14 items-center bg-ink px-5 font-bold text-white uppercase">Devis</a>
      </div>

      <a href="https://theo-dev-silk.vercel.app" className="demo-badge tag fixed bottom-4 left-4 z-30 hidden border-2 border-ink bg-white px-3 py-2 md:block hover:underline">
        Démo · site réalisé par Théo
      </a>
    </>
  );
}
