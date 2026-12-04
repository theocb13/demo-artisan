# Ondin · plombier chauffagiste (démo)

Site pour un artisan plombier chauffagiste : urgences 7j/7, tarifs transparents, zone d'intervention et devis en ligne.

**[Voir le site en ligne](https://demo-artisan-tau.vercel.app)**

![Aperçu du site](docs/apercu.png)

> Site de démonstration : « Ondin Plomberie Chauffage » est une entreprise fictive. L'adresse, le téléphone, l'équipe, les tarifs, les délais et les avis sont inventés, et aucune demande n'est réellement envoyée.

## Fonctionnalités

- **Estimateur de prix** : type de panne, moment (journée, soirée, dimanche) et commune donnent une fourchette TTC avec déplacement et majoration
- **Vérification de la zone d'intervention** : recherche par commune ou code postal (sans accents ni tirets), délai d'arrivée et frais de déplacement, commune mise en évidence sur une carte schématique en SVG
- **Demande de devis en 3 étapes** : besoin, niveau d'urgence (avec consignes de sécurité si urgent), logement, coordonnées et créneau de rappel
- **Disponibilité en direct** (heure de Paris) avec délai d'arrivée estimé
- Bandeau et boutons d'urgence, barre d'appel fixe sur mobile, services avec prix « à partir de », grille de prix fixes, méthode, réalisations, avis, FAQ
- Données structurées `Plumber` et `HVACBusiness` avec zone desservie (schema.org), responsive et accessible

## Stack

- [Next.js 16](https://nextjs.org) (App Router, pages statiques) et React 19
- TypeScript
- Tailwind CSS 4
- Polices auto-hébergées et préchargées (`next/font`), CSS inliné, photos servies par le CDN d'Unsplash
- Hébergement sur [Vercel](https://vercel.com), redéployé à chaque push sur `main`

## Lancer en local

Prérequis : Node.js 20 ou plus récent.

```bash
git clone https://github.com/theocb13/demo-artisan.git
cd demo-artisan
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Pour la version de production : `npm run build` puis `npm start`.

## Structure

| Fichier | Contenu |
| --- | --- |
| `src/lib/data.ts` | Textes, services, barème de prix, communes desservies, avis, FAQ, photos |
| `src/app/page.tsx` | Page d'accueil |
| `src/components/Estimator.tsx` | Estimateur de prix |
| `src/components/ZoneChecker.tsx` | Recherche de commune et carte de la zone |
| `src/components/QuoteForm.tsx` | Demande de devis |
| `src/components/Availability.tsx` | Disponibilité en direct |
| `src/app/globals.css` | Couleurs et polices (bloc `@theme`) |

## Crédits

Photos : [Unsplash](https://unsplash.com) (licence Unsplash). Les photographes sont crédités dans le pied de page du site.

## Auteur

Conçu et développé par **Théo**, développeur web freelance à Marseille : [https://theo-dev-silk.vercel.app](https://theo-dev-silk.vercel.app).
