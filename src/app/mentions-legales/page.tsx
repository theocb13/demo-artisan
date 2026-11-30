import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: `Mentions légales — ${company.fullName} (démo)`,
  description: "Mentions légales du site de démonstration Ondin Plomberie Chauffage, artisan fictif.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
      <Link href="/" className="text-sm font-semibold text-blue hover:underline">← Retour au site</Link>
      <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight md:text-6xl">Mentions légales</h1>
      <div className="mt-10 flex flex-col gap-8 text-lg leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-display text-2xl font-bold text-ink">Site de démonstration</h2>
          <p>
            Ce site présente une entreprise de plomberie et chauffage <strong className="text-ink">fictive</strong>. Il a été conçu et développé par Théo, développeur web freelance, pour illustrer son travail. Le nom, l&apos;adresse, le téléphone, l&apos;équipe, les tarifs, les délais et les avis sont inventés. Aucune demande n&apos;est enregistrée et aucune donnée saisie n&apos;est envoyée.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-bold text-ink">Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-bold text-ink">Photographies</h2>
          <p>Photos issues d&apos;Unsplash, utilisées selon la licence Unsplash. Les crédits figurent en bas de la page d&apos;accueil.</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-bold text-ink">Données personnelles</h2>
          <p>Ce site ne dépose aucun cookie de suivi et ne collecte aucune donnée personnelle.</p>
        </section>
      </div>
    </main>
  );
}
