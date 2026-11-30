import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Availability from "@/components/Availability";
import Estimator from "@/components/Estimator";
import ZoneChecker from "@/components/ZoneChecker";
import QuoteForm from "@/components/QuoteForm";
import { company, faq, photos, reviews, services, steps, zones } from "@/lib/data";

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
  { ...photos.salleDeBain, caption: "Rénovation de salle de bain", cls: "md:col-span-2 md:row-span-2" },
  { ...photos.evier, caption: "Remplacement de siphon", cls: "" },
  { ...photos.vanne, caption: "Mise en pression d'un circuit", cls: "" },
  { ...photos.chantier, caption: "Réseau neuf en rénovation", cls: "" },
  { ...photos.robinet, caption: "Remplacement de robinetterie", cls: "" },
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

function Stars({ className = "text-amber-500" }: { className?: string }) {
  return (
    <span role="img" className={`flex gap-0.5 ${className}`} aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

function SectionHead({ eyebrow, title, text, id, dark = false }: { eyebrow: string; title: string; text?: string; id?: string; dark?: boolean }) {
  return (
    <div className="reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className={`eyebrow ${dark ? "text-sky" : "text-blue"}`}>{eyebrow}</p>
        <h2 id={id} className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[3.4rem]">{title}</h2>
      </div>
      {text && <p className={`max-w-sm text-lg ${dark ? "text-white/80" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Bandeau urgence */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-4 gap-y-1 px-5 py-2.5 text-center text-sm md:justify-between md:px-8">
          <p className="hidden md:block">Fuite, plus d&apos;eau chaude, canalisation bouchée : on intervient 7j/7 de 7 h à 22 h.</p>
          <a href={company.phoneHref} className="inline-flex items-center gap-2 font-semibold hover:underline">
            <span aria-hidden="true" className="size-2 rounded-full bg-alert" />
            Urgence : {company.phone}
          </a>
        </div>
      </div>

      <Header />

      <main id="top">
        {/* Héros */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center">
            <div className="flex flex-col gap-7">
              <Availability />
              <h1 className="font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-[4.4rem]">
                Le plombier qui arrive vite <span className="text-blue">et annonce le prix avant.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                Fuites, débouchage, chauffe-eau, chaudière et pompe à chaleur à {company.city} et alentours. Un artisan local, des tarifs publiés, et un technicien chez vous en moins d&apos;une heure en cas d&apos;urgence.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={company.phoneHref} className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl bg-alert px-7 text-lg font-semibold text-white transition-colors hover:bg-alert-dark">
                  <Icon d={phoneIcon} size={20} />
                  Appeler : {company.phone}
                </a>
                <a href="#devis" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-ink/15 bg-white px-7 text-lg font-semibold hover:border-ink/40">
                  Devis gratuit en ligne
                </a>
              </div>
              <p className="flex items-center gap-3 text-[15px] text-muted">
                <Stars />
                <span><strong className="text-ink">4,9/5</strong> sur 180 avis (fictifs, pour la démo)</span>
              </p>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist md:aspect-[5/5] lg:aspect-[4/5]">
                <Image src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-6 left-4 flex max-w-[16rem] items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgb(13_31_51/0.45)] ring-1 ring-ink/5 md:-left-8">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800">
                  <Icon d="M20 6 9 17l-5-5" size={20} />
                </span>
                <span className="text-sm leading-snug">
                  <strong className="block text-base">Prix ferme annoncé</strong>
                  avant toute intervention, déplacement déduit.
                </span>
              </div>
              <div className="absolute top-4 right-4 rounded-2xl bg-ink/90 px-4 py-3 text-white backdrop-blur">
                <span className="block font-display text-2xl font-extrabold">~ 35 min</span>
                <span className="text-xs text-white/80">délai moyen en urgence</span>
              </div>
            </div>
          </div>

          <ul className="mx-auto grid max-w-7xl gap-px overflow-hidden border-y border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4 lg:rounded-2xl lg:border-x">
            {trust.map((t) => (
              <li key={t.title} className="flex items-center gap-4 bg-white px-5 py-5 md:px-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
                  <Icon d={t.icon} size={22} />
                </span>
                <span>
                  <strong className="block font-display">{t.title}</strong>
                  <span className="text-sm text-muted">{t.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
          <SectionHead id="services-titre" eyebrow="Services" title="Tout ce qui touche à l'eau et au chauffage." text="Du joint qui goutte à la salle de bain complète, avec le même soin et les mêmes prix publiés." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id} className="reveal group flex flex-col gap-4 rounded-3xl bg-white p-7 ring-1 ring-ink/10 transition-shadow hover:shadow-[0_20px_50px_-25px_rgb(13_31_51/0.35)]">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                    <Icon d={s.icon} />
                  </span>
                  {s.urgent && <span className="rounded-full bg-alert-soft px-3 py-1 text-xs font-semibold text-alert-dark">Urgence 7j/7</span>}
                </div>
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="leading-relaxed text-muted">{s.text}</p>
                <p className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4">
                  <span className="font-display font-bold">{s.from}</span>
                  <a href="#devis" className="text-sm font-semibold text-blue hover:underline" aria-label={`Demander un devis : ${s.title}`}>
                    Devis →
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Tarifs */}
        <section id="tarifs" aria-labelledby="tarifs-titre" className="border-y border-ink/10 bg-mist/60">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
            <SectionHead id="tarifs-titre" eyebrow="Tarifs" title="Estimez votre dépannage en 3 clics." text="Nos prix sont publiés. Sur place, le prix ferme est toujours annoncé avant de commencer." />
            <Estimator />
            <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-bold">Prix fixes, toute l&apos;année</h3>
                <p className="text-muted">
                  Main-d&apos;œuvre : 55 € de l&apos;heure. Déplacement : 39 € à {company.city}, déduit si vous acceptez la réparation. Prix TTC avec TVA à 10 % (logement de plus de 2 ans).
                </p>
              </div>
              <ul className="divide-y divide-ink/10 rounded-3xl bg-white px-6 ring-1 ring-ink/10">
                {fixedPrices.map((p) => (
                  <li key={p.label} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-4">
                    <span className="font-medium">{p.label}</span>
                    <span className="leader hidden sm:block" aria-hidden="true" />
                    <span className="ml-auto font-display text-lg font-bold whitespace-nowrap sm:ml-0">{p.price}</span>
                    <span className="w-full text-sm text-muted">{p.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Méthode */}
        <section aria-labelledby="methode-titre" className="bg-ink text-white">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
            <SectionHead id="methode-titre" eyebrow="Comment ça marche" title="Pas de mauvaise surprise, à aucune étape." dark />
            <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="reveal flex flex-col gap-3 border-t border-white/20 pt-6">
                  <span className="font-display text-lg font-extrabold text-sky">0{i + 1}</span>
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                  <p className="leading-relaxed text-white/80">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Zone */}
        <section id="zone" aria-labelledby="zone-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
          <SectionHead id="zone-titre" eyebrow="Zone d'intervention" title="On intervient chez vous ?" text="Tapez votre commune : délai d'arrivée et frais de déplacement s'affichent tout de suite." />
          <ZoneChecker />
        </section>

        {/* L'artisan */}
        <section aria-labelledby="artisan-titre" className="border-t border-ink/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-28 lg:grid-cols-2 lg:items-center">
            <div className="reveal relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist">
                <Image src={photos.sdb.src} alt={photos.sdb.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -right-2 -bottom-6 hidden aspect-square w-[42%] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-mist shadow-xl md:block">
                <Image src={photos.outils.src} alt={photos.outils.alt} fill sizes="20vw" className="object-cover" />
              </div>
            </div>
            <div className="reveal flex flex-col gap-6">
              <p className="eyebrow text-blue">L&apos;artisan</p>
              <h2 id="artisan-titre" className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-[3.4rem]">Une entreprise locale, pas une plateforme.</h2>
              <p className="text-lg leading-relaxed text-muted">
                {company.founder} a créé {company.fullName} en {company.founded} après quinze ans en entreprise de chauffage. Aujourd&apos;hui, trois techniciens salariés interviennent dans toute l&apos;aire toulonnaise, avec des camions équipés pour régler la plupart des pannes dès la première visite.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                Pas de centre d&apos;appels ni de sous-traitance : la personne qui vous répond est celle qui vient chez vous.
              </p>
              <p className="text-sm text-muted">{company.founder} et son équipe sont des personnages fictifs.</p>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-8">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-muted">{s.label}</dt>
                    <dd className="font-display text-4xl font-extrabold tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Réalisations */}
        <section aria-labelledby="realisations-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
          <SectionHead id="realisations-titre" eyebrow="Réalisations" title="Du dépannage au chantier complet." />
          <ul className="grid auto-rows-[200px] grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
            {gallery.map((g) => (
              <li key={g.src} className={`reveal group relative overflow-hidden rounded-3xl bg-mist ${g.cls}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-semibold">{g.caption}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Avis */}
        <section id="avis" aria-labelledby="avis-titre" className="border-y border-ink/10 bg-mist/60">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
            <SectionHead id="avis-titre" eyebrow="Avis clients" title="Ils nous ont appelés un jour de galère." text="Avis fictifs, rédigés pour la démonstration." />
            <ul className="grid gap-5 md:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.name} className="reveal flex flex-col gap-5 rounded-3xl bg-white p-7 ring-1 ring-ink/10">
                  <Stars />
                  <blockquote className="text-lg leading-relaxed">« {r.text} »</blockquote>
                  <p className="mt-auto flex items-center gap-3 border-t border-ink/10 pt-5">
                    <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-blue font-semibold text-white">{r.name[0]}</span>
                    <span>
                      <span className="block font-semibold">{r.name} · {r.city}</span>
                      <span className="text-sm text-muted">{r.job}</span>
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Devis */}
        <section id="devis" aria-labelledby="devis-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
          <SectionHead id="devis-titre" eyebrow="Devis gratuit" title="Décrivez votre besoin, on vous rappelle." text="En urgence, rappel sous 15 minutes. Pour un projet, sous 24 h ouvrées." />
          <QuoteForm />
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-titre" className="border-t border-ink/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 md:py-28 lg:grid-cols-[1fr_1.6fr]">
            <div className="reveal flex flex-col gap-4">
              <p className="eyebrow text-blue">Questions fréquentes</p>
              <h2 id="faq-titre" className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight md:text-5xl">Avant d&apos;appeler.</h2>
            </div>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Appel final */}
        <section className="bg-alert text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">Une fuite ? N&apos;attendez pas.</h2>
              <p className="text-lg text-white">Coupez l&apos;eau au compteur et appelez-nous : un technicien part dans la foulée.</p>
            </div>
            <a href={company.phoneHref} className="inline-flex min-h-14 items-center gap-2.5 rounded-xl bg-white px-7 text-lg font-semibold text-ink transition-colors hover:bg-alert-soft">
              <Icon d={phoneIcon} size={20} />
              {company.phone}
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-20 text-white md:pb-0">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 md:grid-cols-2 md:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className="font-display text-3xl font-extrabold">{company.fullName}</p>
            <p className="max-w-xs text-white/75">Plombier chauffagiste à {company.city}. Dépannage 7j/7, installation et entretien, prix annoncés avant intervention.</p>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-white/70 uppercase">Services</p>
            <ul className="flex flex-col gap-2.5 text-white/85">
              <li><a href="#services" className="hover:text-sky">Dépannage</a></li>
              <li><a href="#services" className="hover:text-sky">Chauffage</a></li>
              <li><a href="#tarifs" className="hover:text-sky">Tarifs</a></li>
              <li><a href="#devis" className="hover:text-sky">Devis gratuit</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-white/70 uppercase">Horaires</p>
            <ul className="flex flex-col gap-2.5 text-white/85">
              <li>Bureau : lun – ven, 8 h – 18 h</li>
              <li>Urgences : 7j/7, 7 h – 22 h</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-white/70 uppercase">Contact</p>
            <address className="flex flex-col gap-2.5 text-white/85 not-italic">
              <span>{company.address}</span>
              <a href={company.phoneHref} className="hover:text-sky">{company.phone}</a>
              <a href={`mailto:${company.email}`} className="hover:text-sky">{company.email}</a>
            </address>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 border-t border-white/15 py-8 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-semibold text-white">Site de démonstration réalisé par Théo</strong>, développeur web freelance. {company.fullName} est une entreprise fictive : adresse, téléphone, équipe, tarifs et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-white">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-white/70">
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

      {/* Barre d'action mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-ink/10 bg-white/95 p-3 backdrop-blur md:hidden">
        <a href={company.phoneHref} className="flex min-h-12 flex-[1.4] items-center justify-center gap-2 rounded-xl bg-alert font-semibold text-white">
          <Icon d={phoneIcon} size={18} />
          Urgence
        </a>
        <a href="#devis" className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-ink/20 font-semibold">Devis gratuit</a>
      </div>

      {/* Badge démo */}
      <p className="demo-badge fixed bottom-20 left-4 z-30 rounded-full bg-ink/90 px-3.5 py-2 text-xs font-medium text-white shadow-lg backdrop-blur md:right-4 md:bottom-4 md:left-auto">
        Démo · site réalisé par <strong>Théo</strong>
      </p>
    </>
  );
}
