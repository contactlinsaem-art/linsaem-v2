import type { FormuleId } from "./offres";

/**
 * Maquettes personnalisées pour les prospects : une page par client, à l'adresse /demo/<slug>.
 *
 * Ces pages ne sont pas indexées (noindex, absentes du sitemap) et ne sont liées
 * nulle part sur le site : seul le prospect qui reçoit le lien les voit.
 *
 * Ajouter une maquette :
 * 1. Copier l'entrée « exemple-institut » ci-dessous et l'adapter (nom, métier, couleurs, textes…).
 * 2. Photos (facultatives) : les déposer dans public/demos/<slug>/ et les référencer par « /demos/<slug>/fichier.jpg ».
 *    Utiliser des photos du prospect (son Instagram) uniquement pour cette maquette privée, ou des photos libres de droits.
 * 3. Déployer, puis envoyer le lien https://www.linsaem.fr/demo/<slug> au prospect.
 *
 * Après la date « expireLe », la page renvoie une 404 (la maquette n'est plus visible).
 */

export type Ambiance = "elegant" | "moderne" | "chaleureux";

export type PhotoDemo = { src: string; alt: string };

export type DemoClient = {
  /** Adresse de la page : /demo/<slug>. Lettres minuscules, chiffres et tirets. */
  slug: string;
  /** Nom de l'activité du prospect, tel qu'il apparaîtra sur son site */
  nom: string;
  /** Métier affiché sous le nom (« Ostéopathe », « Architecte d'intérieur »…) */
  metier: string;
  ville: string;
  /**
   * Mise en page :
   * - standard (par défaut) : site d'une page générique, typographie selon « ambiance »
   * - sauge : reprend la mise en page du modèle Maison Sauge (hero éditorial, bandeau défilant,
   *   prestations filtrables, bloc coloré, réalisations) ; « ambiance » est alors ignorée
   * - paysage : artisans du bâtiment et de l'extérieur (hero photo plein écran, trois pôles d'activité,
   *   étapes du chantier, réalisations en mosaïque, zone d'intervention) ; « ambiance » est ignorée
   */
  gabarit?: "standard" | "sauge" | "paysage";
  /**
   * Autres versions de maquette du même prospect : un sélecteur apparaît dans le bandeau LINSAEM.
   * Lister toutes les versions, y compris la page courante.
   */
  variantes?: { slug: string; libelle: string }[];
  /**
   * Typographies du gabarit standard :
   * - elegant : titres à empattements fins, ton raffiné (beauté, mode, bien-être, architecture)
   * - moderne : titres géométriques, ton net (artisans, bâtiment, conseil, sport)
   * - chaleureux : titres ronds et généreux (restauration, commerce, enfance, coaching)
   */
  ambiance: Ambiance;
  couleurs: {
    /** Couleur de la marque du prospect (boutons, accents) */
    principale: string;
    /** Couleur du texte posé sur la couleur principale ; blanc par défaut */
    surPrincipale?: string;
    /** Fond de page ; blanc cassé par défaut */
    fond?: string;
    /** Couleur du texte (gabarit sauge) ; brun très foncé par défaut */
    texte?: string;
  };
  /** Petite ligne au-dessus de l'accroche ; par défaut « métier · ville » */
  surtitre?: string;
  /** Grande phrase d'accroche du haut de page */
  accroche: string;
  /** Fin de l'accroche mise en valeur (italique, couleur principale) dans le gabarit sauge */
  accrocheEmphase?: string;
  /** Une ou deux phrases sous l'accroche */
  introduction: string;
  /** Libellé du bouton principal (« Prendre rendez-vous », « Demander un devis »…) */
  appelAction: string;
  /** Image de fond du haut de page ; à défaut, un dégradé dans la couleur principale */
  photoPrincipale?: PhotoDemo;
  /** Petite photo superposée au hero (gabarit sauge) */
  photoSecondaire?: PhotoDemo;
  /** Catégories de services, affichées en filtres (gabarit sauge) ; « categorie » de chaque service = « valeur » */
  categoriesServices?: { valeur: string; libelle: string; description?: string }[];
  services: { titre: string; description: string; prix?: string; categorie?: string; photo?: PhotoDemo }[];
  apropos: { titre: string; paragraphes: string[]; photo?: PhotoDemo };
  /** Courts arguments affichés en bandeau (« Sur rendez-vous », « Intervention sous 48 h »…) */
  atouts?: string[];
  galerie?: PhotoDemo[];
  /** Chantiers ou projets réels du prospect (gabarit sauge) */
  realisations?: { titre: string; lieu?: string; description: string; photo?: PhotoDemo }[];
  /** Déroulé d'une intervention (gabarit paysage) */
  etapes?: { titre: string; texte: string }[];
  /** Villes ou secteurs d'intervention (gabarit paysage) */
  zones?: string[];
  /** Types de clients servis (gabarit paysage) */
  clienteles?: { titre: string; texte: string }[];
  /** Chiffres réels uniquement (jamais inventés) */
  chiffres?: { valeur: number; suffixe?: string; libelle: string }[];
  contact: {
    telephone?: string;
    email?: string;
    adresse?: string;
    horaires?: string[];
    /** Identifiant Instagram, sans @ */
    instagram?: string;
  };
  /** Formule LINSAEM proposée au prospect pour ce site */
  formule: FormuleId;
  /** Date de création (AAAA-MM-JJ) */
  creeLe: string;
  /** Date limite d'affichage (AAAA-MM-JJ) ; facultative */
  expireLe?: string;
};

/* ------------------------------------------------------------------------------------------------
 * Garden Precision (Instagram @garden_precision), paysagiste à Clermont-Ferrand — déc. 2026.
 * Intéressé par la formule à 11,99 €, aime le modèle Maison Sauge. Deux versions à lui présenter.
 * Contenus tirés de son compte Instagram ; photos issues de ses publications (maquette privée).
 * ---------------------------------------------------------------------------------------------- */

const photo = (fichier: string, alt: string): PhotoDemo => ({ src: `/demos/garden-precision/${fichier}.jpg`, alt });

const variantesGarden = [
  { slug: "garden-precision", libelle: "Version éditoriale" },
  { slug: "garden-precision-paysage", libelle: "Version paysage" },
];

const gardenPrecisionBase: Omit<DemoClient, "slug" | "gabarit" | "accroche"> = {
  nom: "Garden Precision",
  metier: "Paysagiste",
  ville: "Clermont-Ferrand",
  ambiance: "elegant",
  variantes: variantesGarden,
  couleurs: { principale: "#3f5a36", fond: "#f4efe6", texte: "#22261f" },
  surtitre: "Paysagiste · Clermont-Ferrand & alentours",
  introduction:
    "Paysagiste à Clermont-Ferrand, Garden Precision conçoit, entretient et rénove vos extérieurs : terrasses, allées, maçonnerie paysagère, plantations et taille. Un seul interlocuteur, de la première visite aux dernières finitions.",
  appelAction: "Demander un devis",
  photoPrincipale: photo("jardin-piscine", "Jardin paysager avec piscine, pelouse et massifs plantés sous un ciel bleu"),
  photoSecondaire: photo("terrasse-bois-piscine", ""),
  atouts: ["Devis gratuit", "Particuliers & professionnels", "Création · Entretien · Rénovation", "Clermont-Ferrand & Puy-de-Dôme", "Finitions soignées"],
  categoriesServices: [
    {
      valeur: "creation",
      libelle: "Création",
      description: "Terrasses, allées, murets et plantations : nous donnons forme à l'extérieur dont vous rêvez, pensé pour durer.",
    },
    {
      valeur: "entretien",
      libelle: "Entretien",
      description: "Tonte, taille, débroussaillage, abattage : un jardin net en toute saison, en intervention régulière ou ponctuelle.",
    },
    {
      valeur: "renovation",
      libelle: "Rénovation",
      description: "Allées fatiguées, terrasse vieillissante, jardin laissé de côté : nous redonnons vie à l'existant.",
    },
  ],
  services: [
    {
      categorie: "creation",
      titre: "Terrasses & dallages",
      description:
        "Grès cérame, pavés ou bois exotique : des terrasses et des allées stables et bien drainées, posées avec des finitions nettes, faites pour durer.",
      photo: photo("allee-paves", "Allée en pavés posée le long d'une maison, bordée de végétation"),
    },
    {
      categorie: "creation",
      titre: "Maçonnerie paysagère",
      description:
        "Murs de soutènement en chêne et acier, bordures, bandes de propreté, cheminements : des ouvrages solides qui structurent votre terrain et réduisent l'entretien.",
      photo: photo("soutenement-chene", "Mur de soutènement en poutres de chêne maintenues par des profilés acier"),
    },
    {
      categorie: "creation",
      titre: "Aménagement de jardin",
      description:
        "Plantations, massifs, gravier décoratif, coin aromatique : un jardin dessiné selon vos usages, beau toute l'année et simple à entretenir.",
      photo: photo("massif-arbustes", "Massif d'arbustes taillés devant une maison"),
    },
    {
      categorie: "entretien",
      titre: "Entretien des espaces verts",
      description:
        "Tonte, taille de haies, débroussaillage et nettoyage : un entretien sur mesure, ponctuel ou à l'année, pour un extérieur toujours soigné.",
      photo: photo("haie-taillee", "Haie arrondie fraîchement taillée"),
    },
    {
      categorie: "entretien",
      titre: "Taille d'arbres et d'oliviers",
      description:
        "Une taille raisonnée qui respecte la forme naturelle de chaque arbre, met sa silhouette en valeur et préserve sa vigueur.",
      photo: photo("arbre-taille", "Grand arbre taillé dans un jardin"),
    },
    {
      categorie: "entretien",
      titre: "Abattage",
      description:
        "Abattage d'arbres en toute sécurité, y compris dans les zones difficiles d'accès, par une équipe équipée pour tous types de chantiers.",
      photo: photo("abattage", "Branches d'un arbre abattu au sol dans un jardin"),
    },
    {
      categorie: "renovation",
      titre: "Rénovation d'extérieurs",
      description:
        "Nous reprenons allées, terrasses et massifs existants pour leur redonner une seconde vie, sans forcément tout refaire.",
      photo: photo("jardin-renove", "Jardin rénové avec terrasse et salon d'extérieur"),
    },
    {
      categorie: "renovation",
      titre: "Travaux bois sur mesure",
      description:
        "Bardages, cuisines d'été, habillages et structures en bois, réalisés sur mesure pour prolonger la maison vers le jardin.",
      photo: photo("travaux-bois", "Découpe d'une pièce de bois à la scie circulaire sur chantier"),
    },
  ],
  apropos: {
    titre: "La précision, jusque dans les finitions",
    paragraphes: [
      "Garden Precision est une entreprise de paysage installée à Clermont-Ferrand. Particuliers, professionnels et collectivités lui confient la création, l'entretien et la rénovation de leurs extérieurs, partout dans le Puy-de-Dôme.",
      "La méthode est simple : écouter votre besoin, vous proposer une solution claire et chiffrée, puis soigner chaque détail du chantier. Le devis est personnalisé et gratuit.",
    ],
    photo: photo("chantier", "Paysagiste de Garden Precision au travail sur un chantier"),
  },
  realisations: [
    {
      titre: "Un extérieur sans contrainte",
      lieu: "Vichy",
      description:
        "Objectif du client : moins d'entretien. Une bande de propreté maçonnée, une bande plantée côté maison pour les aromates et un cheminement en gravier blanc cassé.",
      photo: photo("vichy-cheminement", "Cheminement en cailloux blanc cassé bordé d'une bande maçonnée, le long d'une clôture"),
    },
    {
      titre: "Terrasse en bois de cumaru",
      lieu: "Clermont-Ferrand",
      description:
        "Rénovation complète des extérieurs d'une maison en ville, avec la pose d'une terrasse en bois exotique, lame après lame, au bord de la piscine.",
      photo: photo("terrasse-cumaru", "Terrasse en bois exotique devant une maison"),
    },
    {
      titre: "Dallage en grès cérame",
      lieu: "Puy-de-Dôme",
      description: "Un dallage gris grand format, robuste et facile à entretenir, pour une terrasse lumineuse et contemporaine.",
      photo: photo("dallage-gres", "Terrasse en dallage de grès cérame gris"),
    },
    {
      titre: "Cuisine d'été et bardage bois",
      lieu: "Puy-de-Dôme",
      description: "Un coin cuisine extérieur habillé de bois, pensé pour profiter du jardin aux beaux jours.",
      photo: photo("cuisine-ete", "Cuisine d'été et mur habillé de bois dans un jardin"),
    },
  ],
  etapes: [
    { titre: "Premier échange", texte: "Vous décrivez votre projet par téléphone ou par message, et nous convenons d'une visite." },
    { titre: "Visite et devis gratuit", texte: "Sur place, nous étudions votre terrain et vos envies, puis vous remettons un devis détaillé." },
    { titre: "Réalisation", texte: "Le chantier est mené avec méthode, dans le respect des délais annoncés et de votre propriété." },
    { titre: "Suivi", texte: "Un entretien régulier est possible pour garder votre extérieur au meilleur de sa forme." },
  ],
  zones: ["Clermont-Ferrand", "Royat", "Vichy", "Tout le Puy-de-Dôme"],
  clienteles: [
    { titre: "Particuliers", texte: "Jardin, terrasse, abords de piscine : créer, entretenir ou rénover l'extérieur de votre maison." },
    {
      titre: "Professionnels & collectivités",
      texte: "Espaces verts d'entreprises, de résidences ou de communes : interventions ponctuelles ou entretien à l'année.",
    },
  ],
  contact: {
    telephone: "06 21 72 17 59",
    adresse: "à Clermont-Ferrand et alentours",
    instagram: "garden_precision",
  },
  formule: "business",
  creeLe: "2026-12-09",
  expireLe: "2027-01-31",
};

/** Version 1 : mise en page du modèle Maison Sauge, demandée par le prospect. */
const gardenPrecisionEditoriale: DemoClient = {
  ...gardenPrecisionBase,
  slug: "garden-precision",
  gabarit: "sauge",
  accroche: "Des jardins travaillés",
  accrocheEmphase: "avec précision",
};

/** Version 2 : mise en page « paysage », pensée pour un artisan de l'extérieur. */
const gardenPrecisionPaysage: DemoClient = {
  ...gardenPrecisionBase,
  slug: "garden-precision-paysage",
  gabarit: "paysage",
  couleurs: { principale: "#2f5d34", surPrincipale: "#ffffff", fond: "#f6f5f0", texte: "#15201a" },
  accroche: "Votre extérieur, du premier croquis à la dernière finition",
  creeLe: "2026-12-10",
};

export const demos: DemoClient[] = [
  gardenPrecisionEditoriale,
  gardenPrecisionPaysage,
  {
    // Exemple de référence (entreprise fictive) : à copier pour chaque nouveau prospect.
    slug: "exemple-institut",
    nom: "Atelier Pivoinelle",
    metier: "Institut de beauté",
    ville: "Lyon 6e",
    ambiance: "elegant",
    couleurs: { principale: "#9d4b5c", fond: "#fbf6f3" },
    accroche: "Prendre soin de vous, tout simplement.",
    introduction:
      "Soins du visage, épilations et beauté des mains dans un institut calme et lumineux, au cœur du 6e arrondissement.",
    appelAction: "Prendre rendez-vous",
    services: [
      { titre: "Soin du visage éclat", description: "Nettoyage, gommage, masque et modelage relaxant adaptés à votre peau.", prix: "dès 55 €" },
      { titre: "Épilations", description: "À la cire tiède ou au fil, pour un résultat net et durable.", prix: "dès 12 €" },
      { titre: "Beauté des mains", description: "Manucure, pose de vernis semi-permanent et soin hydratant.", prix: "dès 30 €" },
      { titre: "Rehaussement de cils", description: "Un regard ouvert pendant six à huit semaines, sans extensions.", prix: "dès 60 €" },
    ],
    apropos: {
      titre: "Un lieu pensé pour la détente",
      paragraphes: [
        "Diplômée en esthétique, j'ai ouvert l'Atelier pour proposer des soins sans précipitation : chaque rendez-vous commence par un temps d'échange pour comprendre vos attentes.",
        "J'utilise des produits choisis pour leur efficacité et leur respect de la peau, et je vous conseille pour prolonger les effets à la maison.",
      ],
    },
    atouts: ["Sur rendez-vous", "Produits français", "Ouvert le samedi", "Carte cadeau"],
    contact: {
      telephone: "04 00 00 00 00",
      email: "contact@exemple.fr",
      adresse: "Lyon 6e",
      horaires: ["Mardi – vendredi : 9 h 30 – 19 h", "Samedi : 9 h – 17 h"],
      instagram: "exemple",
    },
    formule: "pro",
    creeLe: "2026-12-09",
  },
];

/** Maquette encore visible à la date donnée (les maquettes expirées renvoient une 404). */
export function estVisible(demo: DemoClient, aujourdhui = new Date()): boolean {
  if (!demo.expireLe) return true;
  return aujourdhui <= new Date(`${demo.expireLe}T23:59:59`);
}

export function getDemo(slug: string): DemoClient | undefined {
  return demos.find((d) => d.slug === slug);
}

const dateLongue = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/** « 2026-12-31 » → « 31 décembre 2026 » */
export function formatDate(iso: string): string {
  return dateLongue.format(new Date(`${iso}T12:00:00`));
}
