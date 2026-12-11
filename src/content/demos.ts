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
   * - moderne : beauté, bien-être, commerces (typographie grotesque XXL, cartes arrondies en mosaïque,
   *   carte des tarifs, galerie défilante, FAQ) ; « ambiance » est ignorée
   */
  gabarit?: "standard" | "sauge" | "paysage" | "moderne";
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
  /** Textes d'interface propres au métier (gabarits sauge et paysage) ; valeurs par défaut sinon */
  libelles?: {
    /** Titre de la section services (« Nos prestations ») */
    services?: string;
    /** Phrase à côté du titre des services */
    servicesIntro?: string;
    /** Surtitre de la section à propos (« L'entreprise ») */
    apropos?: string;
    /** Titre de la section réalisations (« Réalisations ») */
    realisations?: string;
    /** Titre et texte du formulaire de contact */
    formulaire?: string;
    formulaireIntro?: string;
    /** Libellé du champ de message */
    message?: string;
  };
  /** Questions fréquentes (gabarit moderne) */
  faq?: { question: string; reponse: string }[];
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
  libelles: { formulaireIntro: "Décrivez votre extérieur et vos envies, nous revenons vers vous rapidement." },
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

/* ------------------------------------------------------------------------------------------------
 * La Pause Brune (Instagram @lapausebrune), prothésiste ongulaire à Beynost — déc. 2026.
 * Tarifs repris de sa story à la une « Tarifs ». Photos issues de ses publications (maquette privée).
 * ---------------------------------------------------------------------------------------------- */

const photoPB = (fichier: string, alt: string): PhotoDemo => ({ src: `/demos/la-pause-brune/${fichier}.jpg`, alt });

const variantesPauseBrune = [
  { slug: "la-pause-brune", libelle: "Version élégante" },
  { slug: "la-pause-brune-moderne", libelle: "Version moderne" },
];

const laPauseBrune: DemoClient = {
  slug: "la-pause-brune",
  variantes: variantesPauseBrune,
  nom: "La Pause Brune",
  metier: "Prothésiste ongulaire",
  ville: "Beynost",
  gabarit: "sauge",
  ambiance: "elegant",
  couleurs: { principale: "#6b1a24", fond: "#f7f1ec", texte: "#2b1a1c" },
  surtitre: "Prothésiste ongulaire · Beynost",
  accroche: "Des ongles soignés,",
  accrocheEmphase: "le temps d'une pause",
  introduction:
    "Gel sans limage, remplissage, French et nail art : à Beynost, La Pause Brune prend soin de vos ongles naturels, dans un moment rien que pour vous.",
  appelAction: "Prendre rendez-vous",
  photoPrincipale: photoPB("bordeaux", "Mains aux ongles amande vernis bordeaux profond"),
  photoSecondaire: photoPB("french-amande", ""),
  atouts: ["Gel sans limage", "Respect de l'ongle naturel", "French intemporelle", "Nail art", "Sur rendez-vous", "Beynost"],
  libelles: {
    services: "Prestations & tarifs",
    servicesIntro: "Technique du gel sans limage, pour une tenue durable et un ongle naturel préservé.",
    apropos: "La Pause Brune",
    realisations: "Coups de cœur",
    formulaire: "Réserver ma pose",
    formulaireIntro: "Indiquez la prestation souhaitée et vos disponibilités : je vous réponds rapidement pour fixer le rendez-vous.",
    message: "Prestation et disponibilités",
  },
  categoriesServices: [
    { valeur: "pose", libelle: "Poses" },
    { valeur: "entretien", libelle: "Entretien & dépose" },
    { valeur: "options", libelle: "Options" },
  ],
  services: [
    {
      categorie: "pose",
      titre: "Gel couleur unie",
      prix: "30 €",
      description: "Pose de gel sur ongle naturel, sans limage : une couleur brillante et une tenue durable, sans abîmer l'ongle.",
      photo: photoPB("gel-bordeaux", "Ongles courts vernis bordeaux sur fond sombre"),
    },
    {
      categorie: "pose",
      titre: "Gel sur capsules",
      prix: "35 €",
      description: "Pour gagner en longueur et choisir la forme qui vous ressemble, avec la même finition soignée.",
      photo: photoPB("capsules-amande", "Ongles longs en amande, rose lacté"),
    },
    {
      categorie: "entretien",
      titre: "Remplissage",
      prix: "30 €",
      description: "Toutes les trois semaines, pour garder des ongles impeccables tout en suivant leur pousse.",
      photo: photoPB("remplissage-nude", "Ongles nude brillants, main posée sur un gant noir"),
    },
    {
      categorie: "entretien",
      titre: "Dépose",
      prix: "10 €",
      description: "Retrait du gel en douceur, sans arracher ni affiner l'ongle naturel.",
      photo: photoPB("depose-naturel", "Ongles courts et naturels, finition nude"),
    },
    {
      categorie: "entretien",
      titre: "Dépose complète + manucure",
      prix: "15 €",
      description: "Retrait du gel suivi d'une manucure, pour repartir sur des ongles nets et en bonne santé.",
      photo: photoPB("manucure", "Main aux ongles naturels soignés devant de la verdure"),
    },
    {
      categorie: "options",
      titre: "French",
      prix: "+ 5 €",
      description: "Une base nude, des pointes blanches et une finition glossy : l'élégance intemporelle.",
      photo: photoPB("french", "French manucure classique sur ongles amande"),
    },
    {
      categorie: "options",
      titre: "Nail art",
      prix: "+ 5 €",
      description: "Motifs, effets et petites touches créatives, selon vos envies et la saison.",
      photo: photoPB("nail-art", "Nail art aux motifs verts sur ongles nude"),
    },
  ],
  apropos: {
    titre: "Une parenthèse rien que pour vous",
    paragraphes: [
      "La Pause Brune, c'est un rendez-vous pour prendre soin de soi, à Beynost : on s'installe, on choisit sa teinte et on prend le temps.",
      "Je travaille le gel sans limage, une technique qui préserve l'ongle naturel tout en offrant une tenue durable. Nude, French, bordeaux profond ou nail art : chaque pose est adaptée à vos mains et à votre style.",
    ],
    photo: photoPB("pause", "Logo La Pause Brune en lettres brillantes sur fond bordeaux"),
  },
  realisations: [
    { titre: "French classique", description: "Base nude, pointes blanches et finition glossy : le coup de cœur dont on ne se lasse pas.", photo: photoPB("french-classique", "French manucure sur ongles amande") },
    { titre: "Bordeaux profond", description: "Une teinte riche et chic, parfaite pour l'automne et les fêtes.", photo: photoPB("bordeaux-chic", "Ongles bordeaux avec une bague") },
    { titre: "Dégradé lacté", description: "Un fondu tout en douceur du rose au blanc, pour un effet naturel et lumineux.", photo: photoPB("degrade", "Ongles en dégradé rose et blanc") },
    { titre: "Nail art de fêtes", description: "Une touche scintillante pour célébrer la fin d'année.", photo: photoPB("noel", "Ongles nude décorés tenant une boule de Noël rouge") },
  ],
  contact: {
    adresse: "Beynost (Ain)",
    horaires: ["Sur rendez-vous", "Réservation par message privé Instagram"],
    instagram: "lapausebrune",
  },
  formule: "pro",
  creeLe: "2026-12-11",
  expireLe: "2027-02-15",
};

/** Version 2 : gabarit moderne, tutoiement comme sur son Instagram. */
const laPauseBruneModerne: DemoClient = {
  ...laPauseBrune,
  slug: "la-pause-brune-moderne",
  gabarit: "moderne",
  couleurs: { principale: "#6b1a24", surPrincipale: "#fbeff0", fond: "#faf6f2", texte: "#1f1416" },
  surtitre: "Prothésiste ongulaire à Beynost",
  accroche: "Offre-toi",
  accrocheEmphase: "une vraie pause",
  introduction:
    "Gel sans limage, French, nail art : des ongles nets et brillants qui respectent ton ongle naturel. Sur rendez-vous, à Beynost.",
  appelAction: "Réserver ma pose",
  libelles: {
    services: "La carte",
    servicesIntro: "Technique du gel sans limage : une tenue durable, sans affiner l'ongle naturel.",
    apropos: "L'esprit Pause Brune",
    realisations: "Les dernières poses",
    formulaire: "Réserve ta pause",
    formulaireIntro: "Envoie-moi la prestation qui te fait envie et tes disponibilités : je te réponds vite pour fixer ton rendez-vous.",
    message: "Prestation et disponibilités",
  },
  apropos: {
    titre: "Un moment rien que pour toi",
    paragraphes: [
      "Chez La Pause Brune, on s'installe, on choisit sa teinte et on prend le temps. Nude, French, bordeaux profond ou nail art : chaque pose est pensée pour tes mains et ton style.",
      "Je travaille le gel sans limage, une technique qui préserve l'ongle naturel tout en offrant une tenue durable.",
    ],
    photo: laPauseBrune.apropos.photo,
  },
  faq: [
    {
      question: "C'est quoi, le gel sans limage ?",
      reponse:
        "Une technique de pose qui ne demande pas de limer la surface de l'ongle naturel : il reste plus épais et plus sain, et le gel tient tout aussi bien.",
    },
    {
      question: "Combien de temps tient une pose ?",
      reponse: "Je conseille un remplissage toutes les trois semaines, pour suivre la pousse et garder des ongles impeccables.",
    },
    {
      question: "Comment réserver ?",
      reponse: "Par message privé sur Instagram (@lapausebrune) : indique la prestation souhaitée et tes disponibilités.",
    },
    {
      question: "Où se trouve La Pause Brune ?",
      reponse: "À Beynost, dans l'Ain. L'adresse exacte t'est envoyée à la confirmation du rendez-vous.",
    },
  ],
  creeLe: "2026-12-11",
};

export const demos: DemoClient[] = [
  laPauseBrune,
  laPauseBruneModerne,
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
