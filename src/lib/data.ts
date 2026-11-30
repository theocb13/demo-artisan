// Données de la démo — entreprise fictive.
// Remplace ces valeurs par celles d'un vrai client.

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const company = {
  name: "Ondin",
  fullName: "Ondin Plomberie Chauffage",
  trade: "Plomberie · Chauffage",
  founder: "Julien Ondin",
  city: "Toulon",
  street: "24 avenue de l'Exemple",
  postalCode: "83000",
  address: "24 avenue de l'Exemple, 83000 Toulon",
  phone: "01 23 45 67 89",
  phoneHref: "tel:+33123456789",
  email: "contact@exemple.fr",
  founded: 2012,
  siret: "000 000 000 00000 (fictif)",
  url: host ? `https://${host}` : "http://localhost:3000",
};

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  hero: {
    src: u("photo-1676210134188-4c05dd172f89"),
    alt: "Plombier travaillant sur une canalisation encastrée",
    credit: "Timur Shakerzianov",
    page: "https://unsplash.com/photos/a-man-working-on-a-pipe-in-a-wall-c314Gh8dXAo",
  },
  chauffeEau: {
    src: u("photo-1676210134190-3f2c0d5cf58d"),
    alt: "Technicien réparant un chauffe-eau",
    credit: "Timur Shakerzianov",
    page: "https://unsplash.com/photos/a-man-fixing-a-water-heater-in-a-room-kxuz4YrLxSc",
  },
  sdb: {
    src: u("photo-1749532125405-70950966b0e5"),
    alt: "Plombier intervenant dans une salle de bain",
    credit: "bhagya laxmi",
    page: "https://unsplash.com/photos/a-plumber-repairs-plumbing-in-a-bathroom-jaP5ClBdIyU",
  },
  evier: {
    src: u("photo-1676210133055-eab6ef033ce3"),
    alt: "Réparation d'un siphon sous un meuble d'évier",
    credit: "Timur Shakerzianov",
    page: "https://unsplash.com/photos/a-man-working-on-a-pipe-in-a-cabinet-wzIjLL4KB-4",
  },
  wc: {
    src: u("photo-1676210134050-6f12c6898395"),
    alt: "Artisan en gants rouges intervenant sur des WC",
    credit: "Timur Shakerzianov",
    page: "https://unsplash.com/photos/a-man-in-a-black-shirt-and-red-gloves-working-on-a-toilet-VAGbjhkxg6I",
  },
  outils: {
    src: u("photo-1454988501794-2992f706932e"),
    alt: "Outils de plomberie rangés à plat",
    credit: "Wesley Caribe",
    page: "https://unsplash.com/photos/flat-lay-photography-of-assorted-color-mechanical-tool-set-TtN_obfWlGw",
  },
  vanne: {
    src: u("photo-1761758674188-2b8e4c89c5e2"),
    alt: "Vanne rouge et manomètre de pression",
    credit: "Gabriel Vasiliu",
    page: "https://unsplash.com/photos/close-up-of-a-red-valve-with-a-pressure-gauge-rmkGUywYGeA",
  },
  robinet: {
    src: u("photo-1585704032915-c3400ca199e7"),
    alt: "Robinet chromé sur un lavabo blanc",
    credit: "Erik Mclean",
    page: "https://unsplash.com/photos/silver-water-faucet-on-white-ceramic-sink-IxfhMTROke8",
  },
  chantier: {
    src: u("photo-1768321918210-a775e4c88f08"),
    alt: "Réseaux de plomberie dans une cloison en cours de rénovation",
    credit: "Olek Buzunov",
    page: "https://unsplash.com/photos/plumbing-and-electrical-work-inside-a-wall-under-construction-iaba8NjdMmc",
  },
};

export type ServiceId = "fuite" | "debouchage" | "chauffe-eau" | "chaudiere" | "pac" | "sdb";

export const services: {
  id: ServiceId;
  title: string;
  text: string;
  from: string;
  icon: string; // tracé SVG 24×24
  urgent?: boolean;
}[] = [
  {
    id: "fuite",
    title: "Recherche et réparation de fuite",
    text: "Fuite visible ou cachée, dégât des eaux, compteur qui tourne : on localise sans casser et on répare dans la foulée.",
    from: "dès 89 €",
    icon: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z",
    urgent: true,
  },
  {
    id: "debouchage",
    title: "Débouchage",
    text: "Évier, douche, WC ou canalisation : débouchage mécanique ou hydrocurage, avec inspection caméra si besoin.",
    from: "dès 99 €",
    icon: "M4 6h10a4 4 0 0 1 4 4v10M4 10h8a2 2 0 0 1 2 2v8M2 6h2v4H2zM16 20h4v2h-4z",
    urgent: true,
  },
  {
    id: "chauffe-eau",
    title: "Chauffe-eau et ballon",
    text: "Plus d'eau chaude ? Dépannage dans la journée, ou remplacement posé avec reprise de l'ancien appareil.",
    from: "dès 890 € posé",
    icon: "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 8v4M9.5 15.5h5",
    urgent: true,
  },
  {
    id: "chaudiere",
    title: "Chaudière : entretien et dépannage",
    text: "Entretien annuel obligatoire avec attestation, dépannage toutes marques gaz et fioul, contrat sans engagement.",
    from: "entretien 119 €",
    icon: "M4 4h16v16H4zM8 15c0-2 2-2.5 2-4.5M12 15c0-2 2-2.5 2-4.5M4 9h16",
  },
  {
    id: "pac",
    title: "Pompe à chaleur",
    text: "Étude, installation et entretien de pompes à chaleur air-eau, avec montage des dossiers d'aides publiques.",
    from: "sur devis",
    icon: "M3 12h3m12 0h3M12 3v3m0 12v3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z",
  },
  {
    id: "sdb",
    title: "Rénovation de salle de bain",
    text: "Douche à l'italienne, remplacement de baignoire, salle de bain adaptée : un seul interlocuteur du plan à la finition.",
    from: "sur devis",
    icon: "M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM6 12V5a2 2 0 0 1 4 0M7 19l-1 2m12-2 1 2",
  },
];

// Barème indicatif pour l'estimateur (prix TTC, TVA 10 % sur logement de plus de 2 ans).
export const pricing = {
  travel: 39,
  hourly: 55,
  surcharge: { jour: 0, soir: 0.5, dimanche: 0.75 } as Record<"jour" | "soir" | "dimanche", number>,
  jobs: {
    fuite: { label: "Réparation de fuite", min: 89, max: 220, hint: "Joint, raccord ou tronçon de tuyau, pièces courantes incluses." },
    debouchage: { label: "Débouchage", min: 99, max: 190, hint: "Débouchage mécanique ; hydrocurage en supplément si nécessaire." },
    "chauffe-eau": { label: "Dépannage chauffe-eau", min: 110, max: 260, hint: "Résistance, thermostat ou groupe de sécurité." },
    chaudiere: { label: "Dépannage chaudière", min: 120, max: 290, hint: "Diagnostic complet et pièces courantes ; entretien annuel : 119 €." },
  } as Record<"fuite" | "debouchage" | "chauffe-eau" | "chaudiere", { label: string; min: number; max: number; hint: string }>,
};

// Communes desservies : délai moyen d'arrivée en urgence et frais de déplacement.
export const zones: { name: string; cp: string; delay: number; fee: number }[] = [
  { name: "Toulon", cp: "83000", delay: 30, fee: 39 },
  { name: "La Seyne-sur-Mer", cp: "83500", delay: 40, fee: 39 },
  { name: "La Valette-du-Var", cp: "83160", delay: 35, fee: 39 },
  { name: "La Garde", cp: "83130", delay: 35, fee: 39 },
  { name: "Le Pradet", cp: "83220", delay: 40, fee: 39 },
  { name: "Six-Fours-les-Plages", cp: "83140", delay: 50, fee: 49 },
  { name: "Sanary-sur-Mer", cp: "83110", delay: 55, fee: 49 },
  { name: "Ollioules", cp: "83190", delay: 40, fee: 39 },
  { name: "Saint-Mandrier-sur-Mer", cp: "83430", delay: 55, fee: 49 },
  { name: "La Crau", cp: "83260", delay: 50, fee: 49 },
  { name: "Hyères", cp: "83400", delay: 60, fee: 59 },
  { name: "Carqueiranne", cp: "83320", delay: 50, fee: 49 },
  { name: "Solliès-Pont", cp: "83210", delay: 55, fee: 49 },
  { name: "Bandol", cp: "83150", delay: 60, fee: 59 },
  { name: "Le Revest-les-Eaux", cp: "83200", delay: 40, fee: 39 },
];

export const steps = [
  { title: "Vous appelez", text: "Un humain décroche, 7 jours sur 7. On qualifie la panne et on vous donne un créneau." },
  { title: "Prix annoncé", text: "Sur place, diagnostic puis prix ferme avant toute intervention. Vous décidez." },
  { title: "On répare", text: "Camion équipé des pièces courantes : la plupart des pannes sont réglées en une visite." },
  { title: "Garantie", text: "Facture détaillée, pièces et main-d'œuvre garanties, photos avant/après envoyées par SMS." },
];

// Avis fictifs, pour la démonstration.
export const reviews = [
  { name: "Isabelle T.", city: "La Garde", text: "Fuite sous l'évier un dimanche soir. Julien était là en 40 minutes, prix annoncé au téléphone et respecté. Rien à redire.", job: "Fuite, urgence dimanche" },
  { name: "Patrick D.", city: "Toulon", text: "Remplacement du ballon d'eau chaude en une matinée, ancien appareil repris, chantier laissé propre. Je recommande.", job: "Chauffe-eau 200 L" },
  { name: "Sarah M.", city: "Six-Fours", text: "Devis clair, aides MaPrimeRénov' gérées pour nous, et une pompe à chaleur qui tourne parfaitement depuis l'hiver dernier.", job: "Pompe à chaleur" },
];

export const faq = [
  { q: "Intervenez-vous vraiment le soir et le week-end ?", a: "Oui, 7 jours sur 7 de 7 h à 22 h pour les urgences (fuite, plus d'eau chaude, canalisation bouchée). Une majoration s'applique le soir et le dimanche, toujours annoncée avant de venir." },
  { q: "Combien coûte un déplacement ?", a: "39 € à Toulon et dans les communes voisines, 49 à 59 € plus loin. Il est déduit de la facture si vous acceptez le devis de réparation." },
  { q: "Le devis est-il gratuit ?", a: "Oui pour les travaux (chauffe-eau, salle de bain, pompe à chaleur). Pour un dépannage, seul le déplacement est facturé si vous refusez la réparation." },
  { q: "Pouvez-vous m'aider pour les aides de l'État ?", a: "Oui. Pour une pompe à chaleur ou un chauffe-eau thermodynamique, nous vérifions votre éligibilité et montons les dossiers avec vous." },
  { q: "Quels moyens de paiement acceptez-vous ?", a: "Carte bancaire sur place, virement, chèque. Paiement en 3 fois sans frais pour les travaux de plus de 1 000 €." },
];
