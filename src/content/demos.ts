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
   */
  gabarit?: "standard" | "sauge";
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
  categoriesServices?: { valeur: string; libelle: string }[];
  services: { titre: string; description: string; prix?: string; categorie?: string; photo?: PhotoDemo }[];
  apropos: { titre: string; paragraphes: string[]; photo?: PhotoDemo };
  /** Courts arguments affichés en bandeau (« Sur rendez-vous », « Intervention sous 48 h »…) */
  atouts?: string[];
  galerie?: PhotoDemo[];
  /** Chantiers ou projets réels du prospect (gabarit sauge) */
  realisations?: { titre: string; lieu?: string; description: string; photo?: PhotoDemo }[];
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

export const demos: DemoClient[] = [
  {
    // Prospect Instagram @garden_precision, déc. 2026 : intéressé par la formule à 11,99 €, aime le modèle Maison Sauge.
    slug: "garden-precision",
    nom: "Garden Precision",
    metier: "Paysagiste",
    ville: "Clermont-Ferrand",
    gabarit: "sauge",
    ambiance: "elegant",
    couleurs: { principale: "#3f5a36", fond: "#f4efe6", texte: "#22261f" },
    surtitre: "Paysagiste · Clermont-Ferrand & alentours",
    accroche: "Des jardins travaillés",
    accrocheEmphase: "avec précision",
    introduction:
      "Création, entretien et rénovation de jardins, terrasses et espaces verts, pour les particuliers comme pour les professionnels, à Clermont-Ferrand et dans tout le Puy-de-Dôme.",
    appelAction: "Demander un devis",
    photoPrincipale: { src: "/demos/garden-precision/jardin-piscine.jpg", alt: "Jardin paysager avec piscine, pelouse et massifs plantés sous un ciel bleu" },
    photoSecondaire: { src: "/demos/garden-precision/terrasse-bois-piscine.jpg", alt: "" },
    atouts: ["Devis gratuit", "Particuliers & professionnels", "Création · Entretien · Rénovation", "Clermont-Ferrand & Puy-de-Dôme", "Finitions soignées"],
    categoriesServices: [
      { valeur: "creation", libelle: "Création" },
      { valeur: "entretien", libelle: "Entretien" },
      { valeur: "renovation", libelle: "Rénovation" },
    ],
    services: [
      { categorie: "creation", titre: "Terrasses & dallages", description: "Dallage en grès cérame, pavage et terrasses : des surfaces robustes et élégantes, posées dans les règles de l'art.", photo: { src: "/demos/garden-precision/allee-paves.jpg", alt: "Allée en pavés posée le long d'une maison, bordée de végétation" } },
      { categorie: "creation", titre: "Maçonnerie paysagère", description: "Murs de soutènement, bordures, bandes de propreté et cheminements, en pierre, bois ou acier.", photo: { src: "/demos/garden-precision/soutenement-chene.jpg", alt: "Mur de soutènement en poutres de chêne maintenues par des profilés acier" } },
      { categorie: "creation", titre: "Aménagement de jardin", description: "Plantations et espaces végétalisés conçus avec vous, pour un extérieur facile à vivre et à entretenir.", photo: { src: "/demos/garden-precision/massif-arbustes.jpg", alt: "Massif d'arbustes taillés devant une maison" } },
      { categorie: "entretien", titre: "Entretien des espaces verts", description: "Tonte, taille, débroussaillage et nettoyage, en intervention régulière ou ponctuelle.", photo: { src: "/demos/garden-precision/haie-taillee.jpg", alt: "Haie arrondie fraîchement taillée" } },
      { categorie: "entretien", titre: "Taille d'arbres et d'oliviers", description: "Une taille raisonnée et structurée, qui met l'arbre en valeur et préserve sa vigueur.", photo: { src: "/demos/garden-precision/arbre-taille.jpg", alt: "Grand arbre taillé dans un jardin" } },
      { categorie: "entretien", titre: "Abattage", description: "Abattage d'arbres en toute sécurité, y compris dans les zones difficiles d'accès.", photo: { src: "/demos/garden-precision/abattage.jpg", alt: "Branches d'un arbre abattu au sol dans un jardin" } },
      { categorie: "renovation", titre: "Rénovation d'extérieurs", description: "Reprise d'allées, de terrasses et de jardins vieillissants pour leur redonner une seconde vie.", photo: { src: "/demos/garden-precision/jardin-renove.jpg", alt: "Jardin rénové avec terrasse et salon d'extérieur" } },
      { categorie: "renovation", titre: "Travaux bois sur mesure", description: "Habillages, ouvertures et structures en bois, ajustés à votre extérieur.", photo: { src: "/demos/garden-precision/travaux-bois.jpg", alt: "Découpe d'une pièce de bois à la scie circulaire sur chantier" } },
    ],
    apropos: {
      titre: "La précision, jusque dans les finitions",
      paragraphes: [
        "Garden Precision accompagne particuliers, professionnels et collectivités dans la création, l'entretien et la rénovation de leurs extérieurs.",
        "Chaque chantier commence par l'écoute de vos besoins : réduire l'entretien, créer une terrasse, sécuriser un terrain… Les prestations sont sur mesure, avec un devis personnalisé et gratuit.",
      ],
      photo: { src: "/demos/garden-precision/chantier.jpg", alt: "Paysagiste de Garden Precision au travail sur un chantier" },
    },
    realisations: [
      {
        titre: "Un extérieur sans contrainte",
        lieu: "Vichy",
        description:
          "Pour réduire l'entretien : bande de propreté maçonnée, bande végétalisée côté maison pour les aromates et cheminement en cailloux blanc cassé.",
        photo: { src: "/demos/garden-precision/vichy-cheminement.jpg", alt: "Cheminement en cailloux blanc cassé bordé d'une bande maçonnée, le long d'une clôture" },
      },
      {
        titre: "Terrasse en bois de cumaru",
        lieu: "Clermont-Ferrand",
        description: "Rénovation complète des extérieurs d'une maison en ville, avec la pose d'une terrasse en bois exotique, lame après lame.",
        photo: { src: "/demos/garden-precision/terrasse-cumaru.jpg", alt: "Terrasse en bois exotique devant une maison" },
      },
      {
        titre: "Cuisine d'été et bardage bois",
        lieu: "Puy-de-Dôme",
        description: "Un coin cuisine extérieur habillé de bois, pensé pour profiter du jardin aux beaux jours.",
        photo: { src: "/demos/garden-precision/cuisine-ete.jpg", alt: "Cuisine d'été et mur habillé de bois dans un jardin" },
      },
      {
        titre: "Dallage en grès cérame",
        lieu: "Puy-de-Dôme",
        description: "Un dallage gris qui allie robustesse et élégance, pour un extérieur facile à vivre.",
        photo: { src: "/demos/garden-precision/dallage-gres.jpg", alt: "Terrasse en dallage de grès cérame gris" },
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
  },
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
