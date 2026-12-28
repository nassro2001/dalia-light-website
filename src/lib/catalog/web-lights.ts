// Appliques LED : un même luminaire existe en plusieurs teintes de lumière (3000K jaune, 6500K blanc…),
// chacune sous sa propre référence ERP, ou une seule référence qui change de teinte (interrupteur 3 couleurs).
// Sur le site, une seule fiche par luminaire : le client choisit la teinte et le décor (intérieur, extérieur), et
// la mise en scène change en fondu. La référence affichée (et demandée en devis) suit la teinte choisie.
// Provisoire, comme web-images.ts : ces regroupements rejoindront l'ERP avant la mise en ligne.

export type Cct = 3000 | 4000 | 4500 | 6000 | 6500;
export type Decor = "interieur" | "exterieur";

export const decorLabels: Record<Decor, string> = { interieur: "Intérieur", exterieur: "Extérieur" };

export function cctLabel(cct: Cct) {
  return `${cct}K`;
}

/** Comme on le dit en magasin : 3000K « jaune », 4000K ou 4500K « neutre », 6500K « blanc ». */
export function cctHint(cct: Cct) {
  return cct <= 3000 ? "jaune" : cct <= 4500 ? "neutre" : "blanc";
}

export type LightGroup = {
  /** Une ligne par teinte, dans l'ordre d'affichage. Plusieurs teintes peuvent partager la même référence. */
  lights: { cct: Cct; ref: string }[];
  /** Mises en scène générées : décor → teinte → image (public/catalogue/scenes/). */
  scenes: Partial<Record<Decor, Partial<Record<Cct, string>>>>;
  /** Ampoule changeable : la teinte dépend de l'ampoule ; la scène est montrée en blanc chaud. */
  bulb?: boolean;
  /** Texte de la ligne Éclairage de la fiche, quand la teinte seule ne suffit pas (ampoule changeable, orientable…). */
  lighting?: string;
  /** Applique 3 couleurs (une seule référence) : la scène éteinte par décor, pour l'interrupteur de la fiche. */
  off?: Partial<Record<Decor, string>>;
  /** Globe à détecteur de mouvement : scène allumée + scène éteinte (`off`) ; il s'allume au passage. */
  sensor?: boolean;
  /** Montrer aussi la photo du produit (ERP) sous la mise en scène : vignette qui s'ouvre en grand. */
  productPhoto?: boolean;
  /** Nom des décors propre à cet article (ex. « Garage » au lieu de « Extérieur »). */
  decorNames?: Partial<Record<Decor, string>>;
};

export const lightGroups: LightGroup[] = [
  {
    lights: [
      { cct: 3000, ref: "2348/WW/MH62-1" },
      { cct: 6500, ref: "2348/WH" },
    ],
    // Applique LED Volute : entrée avec console, façade de villa au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-2348-interieur-3000.webp", 6500: "/catalogue/scenes/led-2348-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-2348-exterieur-3000.webp", 6500: "/catalogue/scenes/led-2348-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "2824J" },
      { cct: 6500, ref: "2824B" },
    ],
    // Applique LED Prisme (double faisceau haut et bas) : coin salon, terrasse de villa au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-2824-interieur-3000.webp", 6500: "/catalogue/scenes/led-2824-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-2824-exterieur-3000.webp", 6500: "/catalogue/scenes/led-2824-exterieur-6500.webp" },
    },
  },
  {
    // Une seule référence, trois teintes : la couleur change à chaque coup d'interrupteur.
    lights: [
      { cct: 3000, ref: "5915/2" },
      { cct: 4500, ref: "5915/2" },
      { cct: 6500, ref: "5915/2" },
    ],
    // Applique LED Pendentifs cristal : salon en soirée, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-5915-2-interieur-3000.webp",
        4500: "/catalogue/scenes/led-5915-2-interieur-4500.webp",
        6500: "/catalogue/scenes/led-5915-2-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-5915-2-interieur-eteinte.webp" },
  },
  {
    // Une seule teinte : pas de choix d'éclairage, seulement le décor.
    lights: [{ cct: 3000, ref: "78-21" }],
    // Applique LED Galet (faisceaux haut et bas) : chambre le soir, entrée de maison au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-78-21-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-78-21-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "AD-WR406-6W" }],
    // Applique LED Ailettes (spot vers le bas) : couloir, façade de villa la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-ad-wr406-6w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-ad-wr406-6w-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "8184GY" }],
    bulb: true,
    // Applique LED Lanterne opale (ampoule changeable, montrée en blanc chaud) : salle de bain, mur de jardin au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-8184gy-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-8184gy-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 6500, ref: "DF1108/MH62-15" }],
    // Applique LED Demi-lune (V vers le bas, blanc froid) : bureau, abri de voiture la nuit.
    scenes: {
      interieur: { 6500: "/catalogue/scenes/led-df1108-interieur-6500.webp" },
      exterieur: { 6500: "/catalogue/scenes/led-df1108-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 6500, ref: "DF1110/62-13WH" }],
    // Applique LED Caisson (deux V, haut et bas, blanc froid) : salle à manger, mur de piscine la nuit.
    scenes: {
      interieur: { 6500: "/catalogue/scenes/led-df1110-interieur-6500.webp" },
      exterieur: { 6500: "/catalogue/scenes/led-df1110-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "DF2380/62-11" },
      { cct: 6500, ref: "DF2380/62-20" },
    ],
    // Applique LED Coussin (boîtier blanc, deux V haut et bas) : salon au mur vert sauge, balcon d'appartement le soir.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-df2380-interieur-3000.webp", 6500: "/catalogue/scenes/led-df2380-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-df2380-exterieur-3000.webp", 6500: "/catalogue/scenes/led-df2380-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "DF8018/5WW" },
      { cct: 6500, ref: "DF8018/5WH" },
    ],
    // Applique LED Sablier (tube noir, deux faisceaux étroits haut et bas) : cage d'escalier, entrée d'immeuble la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-df8018-interieur-3000.webp", 6500: "/catalogue/scenes/led-df8018-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-df8018-exterieur-3000.webp", 6500: "/catalogue/scenes/led-df8018-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 6500, ref: "DF8018/M" }],
    // Applique LED Sablier blanche (même modèle, corps blanc, deux faisceaux haut et bas, blanc froid) : salon au mur bleu nuit, façade en briques la nuit.
    scenes: {
      interieur: { 6500: "/catalogue/scenes/led-df8018-m-interieur-6500.webp" },
      exterieur: { 6500: "/catalogue/scenes/led-df8018-m-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 6500, ref: "DF8116" }],
    // Applique LED Tube opale (deux V haut et bas, bande opale allumée au milieu, blanc froid) : cuisine ouverte, mur en bardage bois la nuit.
    scenes: {
      interieur: { 6500: "/catalogue/scenes/led-df8116-interieur-6500.webp" },
      exterieur: { 6500: "/catalogue/scenes/led-df8116-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "DF8137/2/62-11" },
      { cct: 6500, ref: "DF8137/62-24" },
    ],
    // Applique LED Volets (boîtier noir à deux volets en trapèze, deux V haut et bas) : salon en lambris de chêne, entrée en pierre la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-df8137-interieur-3000.webp", 6500: "/catalogue/scenes/led-df8137-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-df8137-exterieur-3000.webp", 6500: "/catalogue/scenes/led-df8137-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "DF8326/62-20" },
      { cct: 6500, ref: "DF8326/62-19" },
    ],
    // Applique LED Bobine dorée (petite, noir et or, deux cônes de lumière haut et bas) : coin de café-restaurant, pilier de portail la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-df8326-interieur-3000.webp", 6500: "/catalogue/scenes/led-df8326-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-df8326-exterieur-3000.webp", 6500: "/catalogue/scenes/led-df8326-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "DF8627/62-18" },
      { cct: 6500, ref: "DF8627/62-17" },
    ],
    // Applique LED Bobine blanche (même modèle que la Bobine dorée, corps blanc, deux cônes haut et bas) : mur près d'une porte intérieure, façade ocre la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-df8627-interieur-3000.webp", 6500: "/catalogue/scenes/led-df8627-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-df8627-exterieur-3000.webp", 6500: "/catalogue/scenes/led-df8627-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "FX8003/15WBK" }],
    // Applique LED Hublot ovale (cadre noir, diffuseur opale allumé en entier, blanc chaud) : buanderie, porche arrière la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-fx8003-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-fx8003-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-1" }],
    // Applique LED Arc (petite coque noire, deux V haut et bas) : home cinéma, escalier extérieur la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-1-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-1-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-10/219/MH62-5" }],
    // Applique LED Carré opale (panneau opale allumé sur socle noir, blanc chaud) : salle de sport, devanture le soir.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-10-219-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-10-219-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-12/MH62-8" }],
    // Applique LED Trio (barre opale allumée, trois spots qui font chacun un V vers le bas) : cave à vin, passage entre deux maisons la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-12-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-12-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-15" }],
    bulb: true,
    lighting: "3000K, ampoule changeable, applique orientable",
    // Applique LED Cube orientable (cube noir sur un bras, spot à ampoule changeable, tête orientable) : tableau d'un salon, mur de clôture la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-15-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-15-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-15/15W" }],
    // Applique LED Anneau (anneau blanc, disque opale allumé, halo doux dans l'anneau) : chambre au mur vert sauge, porche d'entrée le soir.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-15-15w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-15-15w-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-16/MH62-6" }],
    // Applique LED Galet (ovale opale allumé sur une plaque noire, lueur douce sans faisceau) : salle de bain, mur de patio la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-16-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-16-exterieur-3000.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH62-16WW" },
      { cct: 6500, ref: "MH62-16WH" },
    ],
    // Applique LED Visière (chapeau noir arrondi, face opale bombée allumée, sans faisceau) : cage d'escalier, abri de voiture le soir.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh62-16w-interieur-3000.webp",
        6500: "/catalogue/scenes/led-mh62-16w-interieur-6500.webp",
      },
      exterieur: {
        3000: "/catalogue/scenes/led-mh62-16w-exterieur-3000.webp",
        6500: "/catalogue/scenes/led-mh62-16w-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH62-18" },
      { cct: 6500, ref: "MH62-17" },
    ],
    // Applique LED Capsule (verticale, chapeaux noirs en haut et en bas, face opale bombée allumée, sans faisceau) : salle à manger, bord de piscine le soir.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh62-18-interieur-3000.webp",
        6500: "/catalogue/scenes/led-mh62-18-interieur-6500.webp",
      },
      exterieur: {
        3000: "/catalogue/scenes/led-mh62-18-exterieur-3000.webp",
        6500: "/catalogue/scenes/led-mh62-18-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-18/10W" }],
    // Applique LED Navette (ovale blanc, face allumée + faisceaux haut et bas) : couloir d'appartement, mur de jardin tropical au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-18-10w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-18-10w-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-19/10W" }],
    // Applique LED Lingot (rectangle blanc, face allumée + faisceaux haut et bas) : bibliothèque, terrasse en toit au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-19-10w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-19-10w-exterieur-3000.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH62-20" },
      { cct: 6500, ref: "MH62-19" },
    ],
    // Applique LED Diabolo (noire, deux vitres opales sur les côtés, haut et bas fermés) : véranda, entrée d'immeuble la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-19-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh62-19-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-19-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh62-19-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-2" }],
    // Applique LED Coque (coque noire, faisceaux en V haut et bas) : loft en béton ciré, cour intérieure avec bassin la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-2-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-2-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-3" }],
    // Applique LED Coque 3 faisceaux (3 V en haut, 3 en bas) : palier d'étage, terrasse en bois sur la lagune la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-3-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-3-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-4" }],
    // Applique LED Coque 4 faisceaux (4 V en haut, 4 en bas) : réception d'hôtel, terrasse de restaurant la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-4-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-4-exterieur-3000.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH62-8" },
      { cct: 6500, ref: "MH62-21/MH62-7" },
    ],
    // Applique LED Pavé (pavé opale arrondi, face allumée, sans faisceau) : salle de billard, jardin avec barbecue au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-8-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh62-8-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-8-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh62-8-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-22" }],
    // Applique LED Socle (panneau opale sur cadre noir à socle, face allumée, sans faisceau) : bureau d'architecte, entrée de clinique la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-22-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-22-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH62-25" }],
    // Applique LED Ceinture (noire, 2 V en haut et 2 en bas) : salle de réunion, garage / station de lavage la nuit.
    scenes: {
      interieur: { 6500: "/catalogue/scenes/led-mh62-25-interieur-6500.webp" },
      exterieur: { 6500: "/catalogue/scenes/led-mh62-25-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-6" }],
    // Applique LED Vitrine (boîte vitrée, panneau opale allumé, 1 V en haut et 1 en bas) : hall d'immeuble de bureaux, façade de bar lounge la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-6-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-6-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-6/1amp" }],
    // Applique LED Bloc 1 faisceau (bande opale allumée, 1 V en haut et 1 en bas) : coin bar, atelier de jardin la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-6-1amp-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-6-1amp-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-7/2amp" }],
    // Applique LED Bloc 2 faisceaux (bande opale allumée, 2 V en haut et 2 en bas) : spa, terrain de padel la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-7-2amp-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-7-2amp-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-8/10W" }],
    // Applique LED Disque incliné (disque opale incliné sur platine noire, sans faisceau) : salle de musique, mur de pool house la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-8-10w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-8-10w-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-9/10W" }],
    // Applique LED Carreau incliné (tête carrée opale inclinée sur platine noire, sans faisceau) : chambre d'amis, local vélos et poubelles la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-9-10w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-9-10w-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH62-9/219" }],
    // Applique LED Ardoise (panneau opale plaqué, bandeau noir en bas, sans faisceau) : salle de classe, cour d'école la nuit.
    scenes: {
      interieur: { 6500: "/catalogue/scenes/led-mh62-9-219-interieur-6500.webp" },
      exterieur: { 6500: "/catalogue/scenes/led-mh62-9-219-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH65-1" }],
    // Applique LED Auvent (boîte noire à auvent évasé, panneau opale allumé, sans faisceau) : entrée d'open space, pilier de portail avec numéro la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh65-1-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh65-1-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH65-6" }],
    // Applique LED Torche (corps noir cylindrique, tête opale arrondie allumée) : coin lecture, porte d'entrée de villa la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh65-6-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh65-6-exterieur-3000.webp" },
    },
  },
  {
    // 12W retenues (confirmé par mehdi le 28/11 ; les 5W existent aussi dans l'ERP).
    lights: [
      { cct: 3000, ref: "MH66-11NJ12W" },
      { cct: 6500, ref: "MH66-11NB12W" },
    ],
    // Applique LED Hublot à visière (disque opale, visière noire) : salle d'eau d'invités, porte de service la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-11-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-11-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-11-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-11-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-11NJ5W" },
      { cct: 6500, ref: "MH66-11NB5W" },
    ],
    // Applique LED Hublot à visière petit modèle (5W, ~12 cm) : salle d'eau d'invités, intérieur seulement (l'IA la rendait trop grande dehors).
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-11-5w-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-11-5w-interieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-12BJ" },
      { cct: 6500, ref: "MH66-12BB" },
    ],
    // Applique LED Gélule blanche (boîtier blanc, gélule opale à bande verticale, sans faisceau) : salle de yoga, kiosque de jardin au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-12b-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-12b-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-12b-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-12b-exterieur-6500.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-12NJ" },
      { cct: 6500, ref: "MH66-12NB" },
    ],
    // Applique LED Gélule noire (boîtier noir, gélule opale à bande verticale, sans faisceau) : bureau gaming, entrée de parking la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-12n-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-12n-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-12n-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-12n-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-13" }],
    // Applique LED Réglette (boîtier noir vertical, bande opale allumée) : salle d'attente de cabinet, façade d'atelier d'artiste la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-13-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-13-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-13/1" }],
    // Applique LED Cornet (petit abat-jour noir, allumé en bas et anneau LED en haut) : vestibule, balcon d'appartement au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-13-1-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-13-1-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-14/2" }],
    // Applique LED Cornet double (deux cornets, allumés en bas et en haut) : toilettes d'invités, balcon avec garde-corps en verre au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-14-2-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-14-2-exterieur-3000.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-17" },
      { cct: 6500, ref: "MH66-16" },
    ],
    // Applique LED Aquarium (boîte en verre, panneau opale allumé, un V en haut et un V en bas) : couloir d'hôtel, allée de résidence fermée la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-17-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-17-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-17-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-17-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-22/WW" }],
    // Applique LED Écusson blanc (face opale allumée, LED en bas en V) : chambre d'ado, terrasse de café au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-22-ww-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-22-ww-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-24/WW" }],
    // Applique LED Écusson noir (face opale allumée, LED en bas en V) : studio photo, façade en bois brûlé la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-24-ww-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-24-ww-exterieur-3000.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-26" },
      { cct: 6500, ref: "MH66-25" },
    ],
    // Applique LED Éprouvette (petit cylindre en verre ~15 cm, tube opale, un V en haut et un V en bas) : salle de bain d'enfant, porte-fenêtre de villa la nuit.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh66-26-interieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-26-interieur-6500.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh66-26-exterieur-3000.webp", 6500: "/catalogue/scenes/led-mh66-26-exterieur-6500.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH76-1" }],
    // Applique LED Baguette ovale (réglette opale sur ovale en bois foncé) : chambre parentale, terrasse de maison de plage à Assinie au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh76-1-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh76-1-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH76-12" }],
    lighting: "3000K, allumage tactile",
    // Applique LED Cerceau laiton tactile (anneau opale, dôme en laiton) : salle de bain chic, intérieur seulement.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh76-12-interieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH76-14" }],
    // Applique LED Corde laiton (disque en laiton, deux anneaux de corde lumineuse) : chambre bohème, intérieur seulement.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh76-14-interieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH76-11" }],
    // Applique LED Rouleau laiton (tube opale, bagues et arceau en laiton) : entrée avec console en marbre, intérieur seulement.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh76-11-interieur-3000.webp" },
    },
  },
  {
    // Une seule référence, trois teintes : la fiche montre un interrupteur (éteinte → 3000K → éteinte → 4000K → …).
    lights: [
      { cct: 3000, ref: "MH76-15" },
      { cct: 4000, ref: "MH76-15" },
      { cct: 6500, ref: "MH76-15" },
    ],
    // Applique LED Anneau liseuse laiton (anneau ovale + liseuse orientable) : chambre à côté du lit, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-15-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-15-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-15-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-15-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-3" },
      { cct: 4000, ref: "MH76-3" },
      { cct: 6500, ref: "MH76-3" },
    ],
    // Applique LED Anneau liseuse noir (3 couleurs, interrupteur) : chambre d'hôtel, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-3-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-3-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-3-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-3-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-4" },
      { cct: 4000, ref: "MH76-4" },
      { cct: 6500, ref: "MH76-4" },
    ],
    // Applique LED Cercle liseuse noir (3 couleurs, interrupteur) : coin lecture, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-4-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-4-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-4-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-4-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-5" },
      { cct: 4000, ref: "MH76-5" },
      { cct: 6500, ref: "MH76-5" },
    ],
    // Applique LED Ruban laiton (3 couleurs, interrupteur) : salle à manger au mur vert, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-5-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-5-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-5-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-5-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-6" },
      { cct: 4000, ref: "MH76-6" },
      { cct: 6500, ref: "MH76-6" },
    ],
    // Applique LED Trombone noir (3 couleurs, interrupteur) : coiffeuse avec miroir rond, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-6-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-6-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-6-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-6-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-13" },
      { cct: 4000, ref: "MH76-13" },
      { cct: 6500, ref: "MH76-13" },
    ],
    // Applique LED Ellipse laiton (3 couleurs, interrupteur) : salon avec canapé bouclé, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-13-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-13-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-13-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-13-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-7" },
      { cct: 4000, ref: "MH76-7" },
      { cct: 6500, ref: "MH76-7" },
    ],
    // Applique LED Pilule laiton (3 couleurs, interrupteur) : couloir d'appartement, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-7-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-7-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-7-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-7-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-8" },
      { cct: 4000, ref: "MH76-8" },
      { cct: 6500, ref: "MH76-8" },
    ],
    // Applique LED Trombone laiton (3 couleurs, interrupteur) : salle de bain au mur vert sauge, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-8-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-8-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-8-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-8-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH76-9" },
      { cct: 4000, ref: "MH76-9" },
      { cct: 6500, ref: "MH76-9" },
    ],
    // Applique LED Feuille laiton (3 couleurs, interrupteur) : bureau au mur bleu nuit, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh76-9-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh76-9-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh76-9-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh76-9-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-1" },
      { cct: 4000, ref: "MH82-1" },
      { cct: 6500, ref: "MH82-1" },
    ],
    // Applique LED Double spot bois laiton (3 couleurs, interrupteur) : au-dessus d'un bureau, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-1-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-1-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-1-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-1-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-10" },
      { cct: 4000, ref: "MH82-10" },
      { cct: 6500, ref: "MH82-10" },
    ],
    // Applique LED Réglette miroir noire (3 couleurs, interrupteur) : au-dessus du miroir des toilettes, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-10-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-10-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-10-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-10-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-11" },
      { cct: 4000, ref: "MH82-11" },
      { cct: 6500, ref: "MH82-11" },
    ],
    // Applique LED Réglette miroir chromée (3 couleurs, interrupteur) : au-dessus d'un tableau dans un bureau, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-11-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-11-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-11-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-11-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-12" },
      { cct: 4000, ref: "MH82-12" },
      { cct: 6500, ref: "MH82-12" },
    ],
    // Applique LED Réglette miroir chromée petit modèle (3 couleurs, interrupteur) : au-dessus du miroir d'une salle de bain, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-12-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-12-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-12-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-12-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-14" },
      { cct: 4000, ref: "MH82-14" },
      { cct: 6500, ref: "MH82-14" },
    ],
    // Applique LED Réglette tableau alu (3 couleurs, interrupteur) : au-dessus d'un tableau dans un salon, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-14-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-14-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-14-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-14-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-3" },
      { cct: 4000, ref: "MH82-3" },
      { cct: 6500, ref: "MH82-3" },
    ],
    // Applique LED Double spot chêne noir (3 couleurs, interrupteur) : au-dessus d'un bureau scandinave, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-3-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-3-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-3-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-3-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-4" },
      { cct: 4000, ref: "MH82-4" },
      { cct: 6500, ref: "MH82-4" },
    ],
    // Applique LED Triple spot chêne noir (3 couleurs, interrupteur) : plan de travail de cuisine, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-4-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-4-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-4-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-4-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-5" },
      { cct: 4000, ref: "MH82-5" },
      { cct: 6500, ref: "MH82-5" },
    ],
    // Applique LED Double spot bronze halo (3 couleurs, interrupteur) : tête de lit, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-5-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-5-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-5-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-5-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-7" },
      { cct: 4000, ref: "MH82-7" },
      { cct: 6500, ref: "MH82-7" },
    ],
    // Applique LED Réglette miroir blanche (3 couleurs, interrupteur) : salle de bain carrelée blanche, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-7-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-7-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-7-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-7-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH82-9" },
      { cct: 4000, ref: "MH82-9" },
      { cct: 6500, ref: "MH82-9" },
    ],
    // Applique LED Réglette miroir noire grand modèle (3 couleurs, interrupteur) : miroir d'entrée, intérieur seulement.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/led-mh82-9-interieur-3000.webp",
        4000: "/catalogue/scenes/led-mh82-9-interieur-4000.webp",
        6500: "/catalogue/scenes/led-mh82-9-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/led-mh82-9-interieur-eteinte.webp" },
  },
  {
    // Applique lavabo Réglette à interrupteur Ingelec (ampoule changeable, montrée en blanc chaud) : petite salle d'eau, intérieur seulement.
    lights: [{ cct: 3000, ref: "ING7542" }],
    bulb: true,
    lighting: "Ampoule changeable, blanc ou jaune",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/lavabo-ing7542-interieur.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "R7003-2BK" }],
    bulb: true,
    // Applique LED Totem noir (ampoule changeable, montrée en blanc chaud) : façade de villa moderne la nuit, extérieur seulement.
    scenes: {
      exterieur: { 3000: "/catalogue/scenes/led-r7003-2bk-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "R7003-2GY" }],
    bulb: true,
    // Applique LED Totem gris (ampoule changeable, montrée en blanc chaud) : cour en gravier avec oliviers au crépuscule, extérieur seulement.
    scenes: {
      exterieur: { 3000: "/catalogue/scenes/led-r7003-2gy-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "R7004GY" }],
    bulb: true,
    // Applique LED Totem croisé gris (ampoule changeable, montrée en blanc chaud) : maison coloniale à volets la nuit, extérieur seulement.
    scenes: {
      exterieur: { 3000: "/catalogue/scenes/led-r7004gy-exterieur-3000.webp" },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH62-20/7W" }],
    // Applique LED Navette petit modèle (face allumée + faisceaux haut et bas) : chambre d'enfant, pergola avec hamac au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-20-7w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-20-7w-exterieur-3000.webp" },
    },
  },
  {
    // MH62-21/7W/MH62-11 est le même article (doublon ERP, à laisser décoché).
    lights: [{ cct: 3000, ref: "MH62-21/7W" }],
    // Applique LED Lingot petit modèle (face allumée + faisceaux haut et bas) : dressing, maison de plage à Assinie au crépuscule.
    scenes: {
      interieur: { 3000: "/catalogue/scenes/led-mh62-21-7w-interieur-3000.webp" },
      exterieur: { 3000: "/catalogue/scenes/led-mh62-21-7w-exterieur-3000.webp" },
    },
  },
  {
    // Globe étanche ovale à grille, douille B22 (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "11-262" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-11-262-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-11-262-exterieur.webp" },
    },
  },
  {
    // Globe étanche rond LINA, douille B22 (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "7101/04A" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-7101-04a-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-7101-04a-exterieur.webp" },
    },
  },
  {
    // Globe étanche rond diamant, douille E27 (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "7121/03A" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-7121-03a-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-7121-03a-exterieur.webp" },
    },
  },
  {
    // Globe étanche carré, douille B22 (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "582301290" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-582301290-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-582301290-exterieur.webp" },
    },
  },
  {
    // Globe étanche ovale LINA, douille B22 (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "7100/04A" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-7100-04a-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-7100-04a-exterieur.webp" },
    },
  },
  {
    // Globe étanche rond en verre, douille E27 (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "7221V" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-7221v-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-7221v-exterieur.webp" },
    },
  },
  {
    // Globe étanche rond en verre, douille B22 (même globe que 7221V) (ampoule changeable, montrée en blanc chaud) : douche, extérieur.
    lights: [{ cct: 3000, ref: "7201V" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-7221v-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-7221v-exterieur.webp" },
    },
  },
  {
    // Globe étanche rond noir, douille B22 (ampoule changeable, montrée en blanc chaud) : douche en marbre noir, mur en bois brûlé.
    lights: [{ cct: 3000, ref: "11-264" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-11-264-interieur.webp" },
      exterieur: { 3000: "/catalogue/scenes/globe-11-264-exterieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3002/200x200 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3002/200x200" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3002-200x200-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 4001/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4001/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-4001-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 4004/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4004/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-4004-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 4007/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4007/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-4007-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 4011/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4011/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-4011-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule FX3325/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3325/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-fx3325-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule FX4005/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX4005/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-fx4005-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule FX4012/250x250 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX4012/250x250" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-fx4012-250x250-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3001/9 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3001/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3001-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3002/9 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3002/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3002-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3003/9 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3003/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3003-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3004/9 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3004/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3004-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3005/9 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3005/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3005-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3005/9-1 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3005/9-1" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3005-9-1-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3006/9 (ampoule changeable, montrée en blanc chaud) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3006/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3006-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3007/9 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3007/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3007-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3012/9 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3012/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3012-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3016/9 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3016/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3016-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 3101/9 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3101/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-3101-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 4001/9 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4001/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-4001-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 4011/9 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4011/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-4011-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule 5002/9 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "5002/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-5002-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule FX3012/9 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3012/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-fx3012-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule FX3015/9 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3015/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-fx3015-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 1 ampoule FX3026/9 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3026/9" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe-fx3026-9-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3325/300x300 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3325/300x300" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3325-300x300-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3003/300x300 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3003/300x300" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3003-300x300-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 4006R/300x300 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4006R/300x300" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-4006r-300x300-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 4007/300x300 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4007/300x300" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-4007-300x300-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 4011/300x300 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4011/300x300" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-4011-300x300-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules FX4005/300x300 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX4005/300x300" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-fx4005-300x300-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3003/12 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3003/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3003-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3005/12 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3005/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3005-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3005/12-1 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3005/12-1" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3005-12-1-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3101/12 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3101/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3101-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules FX3026/12 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3026/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-fx3026-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3002/12 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3002/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3002-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3007/12 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3007/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3007-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 3016/12 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3016/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-3016-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 4001/12 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4001/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-4001-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 4011/12 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4011/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-4011-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules 5002/12 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "5002/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-5002-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules FX3012/12 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3012/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-fx3012-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 2 ampoules FX3015/12 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3015/12" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe2-fx3015-12-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3325/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3325/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3325-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4004/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4004/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4004-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4007/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4007/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4007-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4012/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4012/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4012-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3000/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3000/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3000-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3001/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3001/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3001-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3002/16 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3002/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3002-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3003/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3003/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3003-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3004/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3004/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3004-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3005/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3005/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3005-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3005/16-1 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3005/16-1" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3005-16-1-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3016/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3016/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3016-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3101/16 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3101/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3101-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4001/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4001/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4001-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4011/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4011/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4011-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 5002/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "5002/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-5002-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules FX3012/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3012/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-fx3012-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules FX7001/400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX7001/400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-fx7001-400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3002/400x400 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3002/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3002-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3002A/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3002A/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3002a-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3003/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3003/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3003-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4001/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4001/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4001-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 4005/400x400 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "4005/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-4005-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules FX4011/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX4011/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-fx4011-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3006/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3006/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3006-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules FX4006/400x400 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX4006/400x400" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-fx4006-400x400-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules FX3015/16 (ampoule changeable, montrée en blanc chaud, au mur) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3015/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-fx3015-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules FX3026/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "FX3026/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-fx3026-16-interieur.webp" },
    },
  },
  {
    // Globe en verre 3 ampoules 3007/16 (ampoule changeable, montrée en blanc chaud, au plafond) : intérieur seulement.
    lights: [{ cct: 3000, ref: "3007/16" }],
    bulb: true,
    lighting: "Ampoule changeable",
    scenes: {
      interieur: { 3000: "/catalogue/scenes/globe3-3007-16-interieur.webp" },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-4BJ" },
      { cct: 6500, ref: "MH66-4BB" },
    ],
    // Globe LED ovale blanc 20W (face opale lisse) : terrasse couverte au crépuscule.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-4b-exterieur-3000.webp",
        6500: "/catalogue/scenes/globeled-mh66-4b-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "8003/15WBJ" },
      { cct: 6500, ref: "8003-15WB" },
    ],
    // Globe LED ovale à cadre blanc 15W : cour arrière avec évier en pierre le soir.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-8003-15w-exterieur-3000.webp",
        6500: "/catalogue/scenes/globeled-8003-15w-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-20/WW" },
      { cct: 6500, ref: "MH66-19/WH" },
    ],
    // Globe LED Tonneau blanc (face opale bombée) : loggia avec hamac au crépuscule.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-20-19-exterieur-3000.webp",
        6500: "/catalogue/scenes/globeled-mh66-20-19-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "FX8001/240x240BK" },
      { cct: 6500, ref: "8001/240x240WH" },
    ],
    // Globe LED carré noir 24 cm (au plafond) : cuisine en chêne clair.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-8001-240-interieur-3000.webp",
        6500: "/catalogue/scenes/globeled-8001-240-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-18/WW" }],
    // Globe LED Tonneau noir (bords noirs) : allée avec bambous la nuit.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-18-exterieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-4/WW" }],
    // Globe LED ovale noir (face opale lisse) : coursive d’immeuble au crépuscule.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-4ww-exterieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH12-18/WH" }],
    // Globe LED Blason blanc : entrée de maison avec frangipanier au crépuscule.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/globeled-mh12-18-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH12-19/BK" }],
    // Globe LED Blason noir : galerie devant une boutique de fleurs le soir.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/globeled-mh12-19-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH66-12/WH" }],
    // Globe LED Diamant blanc (pans coupés) : patio avec bougainvillier au crépuscule.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/globeled-mh66-12-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH12-70/MH12-2" }],
    // Globe LED ovale à cadre noir : petit balcon d’appartement le soir.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/globeled-mh12-70-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH12-12/WH" }],
    // Globe LED carré bois 24 cm (au plafond) : couloir scandinave.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/globeled-mh12-12-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH12-15/WH" }],
    // Globe LED carré bois 30 cm (au plafond) : chambre en bois clair.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/globeled-mh12-15-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "8001/300x300" }],
    // Globe LED carré noir 30 cm (au plafond) : bureau moderne.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/globeled-8001-300-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "249978U" }],
    // Globe LED rond blanc 24W 30 cm (au plafond) : cuisine bleu marine.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/globeled-249978u-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "7503/18AB" }],
    // Globe LED rond blanc 18W 21 cm (au plafond) : cellier.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/globeled-7503-18-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "PL-40" }],
    // Globe LED carré Illusion 40 cm (verre à damier) : salon au canapé vert olive.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-pl-40-interieur-3000.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-1/28WB" },
      { cct: 4000, ref: "MH66-1/28WB" },
      { cct: 6500, ref: "MH66-1/28WB" },
    ],
    // Globe LED rond blanc 28W (3 couleurs, au plafond) : atelier de couture.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-mh66-1-28-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-mh66-1-28-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-mh66-1-28-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-mh66-1-28-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-1/MH66-2/36WB" },
      { cct: 4000, ref: "MH66-1/MH66-2/36WB" },
      { cct: 6500, ref: "MH66-1/MH66-2/36WB" },
    ],
    // Globe LED rond blanc 36W 37 cm (3 couleurs, au plafond) : salon au canapé terracotta.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-mh66-1-36-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-mh66-1-36-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-mh66-1-36-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-mh66-1-36-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-1/48WB" },
      { cct: 4000, ref: "MH66-1/48WB" },
      { cct: 6500, ref: "MH66-1/48WB" },
    ],
    // Globe LED rond blanc 48W 47 cm (3 couleurs, au plafond) : grande salle à manger.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-mh66-1-48-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-mh66-1-48-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-mh66-1-48-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-mh66-1-48-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "8004/365BK" },
      { cct: 4000, ref: "8004/365BK" },
      { cct: 6500, ref: "8004/365BK" },
    ],
    // Globe LED rond noir 36 cm (3 couleurs, au plafond) : cuisine en brique.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-8004-365bk-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-8004-365bk-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-8004-365bk-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-8004-365bk-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "FX8004/285BK" },
      { cct: 4000, ref: "FX8004/285BK" },
      { cct: 6500, ref: "FX8004/285BK" },
    ],
    // Globe LED rond noir 28 cm (3 couleurs, au plafond) : entrée avec verrière noire.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-8004-285bk-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-8004-285bk-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-8004-285bk-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-8004-285bk-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "8004/285WH/MH12-4" },
      { cct: 4000, ref: "8004/285WH/MH12-4" },
      { cct: 6500, ref: "8004/285WH/MH12-4" },
    ],
    // Globe LED rond blanc 28 cm (3 couleurs, au plafond) : salle de jeux.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-8004-285wh-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-8004-285wh-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-8004-285wh-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-8004-285wh-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "8004/285SL" },
      { cct: 4000, ref: "8004/285SL" },
      { cct: 6500, ref: "8004/285SL" },
    ],
    // Globe LED rond argent 28 cm (3 couleurs, au plafond) : cuisine gris perle.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-8004-285sl-interieur-3000.webp",
        4000: "/catalogue/scenes/globeled-8004-285sl-interieur-4000.webp",
        6500: "/catalogue/scenes/globeled-8004-285sl-interieur-6500.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-8004-285sl-interieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-5/B" },
      { cct: 4000, ref: "MH66-5/B" },
      { cct: 6500, ref: "MH66-5/B" },
    ],
    // Globe LED Hublot blanc 20 cm (3 couleurs) : terrasse couverte avec salon en rotin.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-5-exterieur-3000.webp",
        4000: "/catalogue/scenes/globeled-mh66-5-exterieur-4000.webp",
        6500: "/catalogue/scenes/globeled-mh66-5-exterieur-6500.webp",
      },
    },
    off: { exterieur: "/catalogue/scenes/globeled-mh66-5-exterieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-6/N" },
      { cct: 4000, ref: "MH66-6/N" },
      { cct: 6500, ref: "MH66-6/N" },
    ],
    // Globe LED Hublot noir 20 cm (3 couleurs) : toit-terrasse avec barbecue.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-6-exterieur-3000.webp",
        4000: "/catalogue/scenes/globeled-mh66-6-exterieur-4000.webp",
        6500: "/catalogue/scenes/globeled-mh66-6-exterieur-6500.webp",
      },
    },
    off: { exterieur: "/catalogue/scenes/globeled-mh66-6-exterieur-eteinte.webp" },
  },
  {
    lights: [
      { cct: 3000, ref: "MH66-13/MH66-1" },
      { cct: 4000, ref: "MH66-13/MH66-1" },
      { cct: 6500, ref: "MH66-13/MH66-1" },
    ],
    // Globe LED ovale strié (3 couleurs) : terrasse de bungalow en bord de mer.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh66-13-exterieur-3000.webp",
        4000: "/catalogue/scenes/globeled-mh66-13-exterieur-4000.webp",
        6500: "/catalogue/scenes/globeled-mh66-13-exterieur-6500.webp",
      },
    },
    off: { exterieur: "/catalogue/scenes/globeled-mh66-13-exterieur-eteinte.webp" },
  },
  {
    lights: [{ cct: 3000, ref: "3520" }],
    // Globe LED Illusion mural (verre bombé à damier) : cage d’escalier en chêne.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-3520-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "3521" }],
    // Globe LED Miroir 3 boules (au plafond) : coin coiffeuse.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-3521-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH66-2J/30W" }],
    // Globe LED rond à détecteur 25 cm (au plafond) : palier d’immeuble.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/globeled-mh66-2j-interieur-3000.webp",
      },
    },
    off: { interieur: "/catalogue/scenes/globeled-mh66-2j-interieur-eteinte.webp" },
    sensor: true,
  },
  {
    lights: [{ cct: 3000, ref: "MH62-16/12W" }],
    // Globe LED mural noir à détecteur (rectangle) : allée de garage la nuit.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh62-16-exterieur-3000.webp",
      },
    },
    off: { exterieur: "/catalogue/scenes/globeled-mh62-16-exterieur-eteinte.webp" },
    sensor: true,
  },
  {
    lights: [{ cct: 3000, ref: "MH62-17/12W" }],
    // Globe LED mural cube à détecteur : portillon d’entrée la nuit.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/globeled-mh62-17-exterieur-3000.webp",
      },
    },
    off: { exterieur: "/catalogue/scenes/globeled-mh62-17-exterieur-eteinte.webp" },
    sensor: true,
  },
  {
    lights: [{ cct: 6500, ref: "MH66-10/15W" }],
    // Globe LED ovale à détecteur : passage de service la nuit.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/globeled-mh66-10-exterieur-6500.webp",
      },
    },
    off: { exterieur: "/catalogue/scenes/globeled-mh66-10-exterieur-eteinte.webp" },
    sensor: true,
  },
  {
    lights: [
      { cct: 3000, ref: "1050204038" },
      { cct: 4000, ref: "1050204037" },
      { cct: 6500, ref: "1050204039" },
    ],
    // LED hexagonale, kit 14 hexagones 4,84 x 2,45 m (plan du guide d’installation) : salle de sport et garage.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/hex-kit-14-interieur-3000.webp",
        4000: "/catalogue/scenes/hex-kit-14-interieur-4000.webp",
        6500: "/catalogue/scenes/hex-kit-14-interieur-6500.webp",
      },
      exterieur: {
        3000: "/catalogue/scenes/hex-kit-14-exterieur-3000.webp",
        4000: "/catalogue/scenes/hex-kit-14-exterieur-4000.webp",
        6500: "/catalogue/scenes/hex-kit-14-exterieur-6500.webp",
      },
    },
    decorNames: { interieur: "Salle de sport", exterieur: "Garage" },
  },
  {
    lights: [{ cct: 6500, ref: "INGR371/20" }],
    // Réglette Ingelec 60 cm (tube LED) : petit atelier.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr371-20-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGR371/40" }],
    // Réglette Ingelec 1m20 (tube LED) : couloir de bureau.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr371-40-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "510175U" }],
    // Réglette étanche Zenitech 60 cm : buanderie.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-510175u-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGR983/20" }],
    // Réglette étanche Ingelec 60 cm : réserve.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr983-20-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGR983/40" }],
    // Réglette étanche Ingelec 1m20 : parking couvert.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr983-40-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-BLL1245W65-01" }],
    // Réglette LED Midea 1m20 45W : open-space.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-mdl-bll1245w65-01-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "510176U" }],
    // Réglette LED étanche Zenitech 1m20 : station de lavage.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-510176u-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGR989/40" }],
    // Réglette LED étanche Ingelec 1m20 36W : entrepôt.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr989-40-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGR361/18" }],
    // Réglette LED plate Ingelec 18W : cuisine de restaurant.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr361-18-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-34" },
      { cct: 6500, ref: "MH10-15" },
    ],
    // Réglette LED Dalia 1m20 3 rangées (3000K et 6500K) : petite boutique.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/reglette-mh10-34-interieur-3000.webp",
        6500: "/catalogue/scenes/reglette-mh10-34-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGR984/40" }],
    // Réglette étanche double Ingelec 1m20 (2 tubes LED) : atelier mécanique.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/reglette-ingr984-40-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DLM80R24-03" }],
    productPhoto: true,
    // Spot Midea 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dlm80r24-03-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MDL-DL40R10W-03A" },
      { cct: 4000, ref: "MDL-DL40R10W-03A" },
      { cct: 6500, ref: "MDL-DL40R10W-03A" },
    ],
    productPhoto: true,
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    // Spot Midea 10W 3 couleurs : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dl40r10w-03a-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mdl-dl40r10w-03a-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mdl-dl40r10w-03a-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DL40R10W-03B" }],
    productPhoto: true,
    // Spot Midea 10W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dl40r10w-03b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-DL40R10W-03J" }],
    productPhoto: true,
    // Spot Midea 10W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dl40r10w-03j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DL50R14W-03B" }],
    productPhoto: true,
    // Spot Midea 14W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dl50r14w-03b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DLM06R16W-02B" }],
    productPhoto: true,
    // Spot Midea 16W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dlm06r16w-02b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-PSS24WB" }],
    productPhoto: true,
    // Spot Midea 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-pss24wb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DL08R24W-02B" }],
    productPhoto: true,
    // Spot Midea 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dl08r24w-02b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-25R04W-03-6500" }],
    productPhoto: true,
    // Spot Midea 4W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-25r04w-03-6500-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MDL-DL25R04W-03A" },
      { cct: 4000, ref: "MDL-DL25R04W-03A" },
      { cct: 6500, ref: "MDL-DL25R04W-03A" },
    ],
    productPhoto: true,
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    // Spot Midea 4W 3 couleurs : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dl25r04w-03a-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mdl-dl25r04w-03a-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mdl-dl25r04w-03a-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-PR4WB" }],
    productPhoto: true,
    // Spot Midea 4W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-pr4wb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-DL25R04W-03J" }],
    productPhoto: true,
    // Spot Midea 4W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dl25r04w-03j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-PR4WB2" }],
    productPhoto: true,
    // Spot Midea 4W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-pr4wb2-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-SP06WB" }],
    productPhoto: true,
    // Spot Midea 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-sp06wb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MDL-DL30R06W-03A" },
      { cct: 4000, ref: "MDL-DL30R06W-03A" },
      { cct: 6500, ref: "MDL-DL30R06W-03A" },
    ],
    productPhoto: true,
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    // Spot Midea 6W 3 couleurs : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dl30r06w-03a-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mdl-dl30r06w-03a-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mdl-dl30r06w-03a-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DL30R06W-03B" }],
    productPhoto: true,
    // Spot Midea 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dl30r06w-03b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-SP06WB2" }],
    productPhoto: true,
    // Spot Midea 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-sp06wb2-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DLM04R06W-02B" }],
    productPhoto: true,
    // Spot Midea 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dlm04r06w-02b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DL35R08W-03B" }],
    productPhoto: true,
    // Spot Midea 8W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dl35r08w-03b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DLS08WB" }],
    productPhoto: true,
    // Spot Midea 8W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dls08wb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DLS50R09W65-01B" }],
    productPhoto: true,
    // Spot Midea 9W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dls50r09w65-01b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-DLS50R09W65-01B2" }],
    productPhoto: true,
    // Spot Midea 9W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-dls50r09w65-01b2-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-DLS50R09W30-01J" }],
    productPhoto: true,
    // Spot Midea 9W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dls50r09w30-01j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-DLS50R09W65-01B22" }],
    productPhoto: true,
    // Spot Midea 9W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-dls50r09w65-01b22-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-SP03WJ2" }],
    productPhoto: true,
    // Spot Midea 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mdl-sp03wj2-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-SP03WJ" }],
    productPhoto: true,
    // Spot Midea 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mdl-sp03wj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLADER10B" }],
    productPhoto: true,
    // Spot Ingelec 10W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplader10b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGPLADER10J" }],
    productPhoto: true,
    // Spot Ingelec 10W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingplader10j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGPLBR18EJ" }],
    productPhoto: true,
    // Spot Ingelec 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingplbr18ej-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLBR18EB" }],
    productPhoto: true,
    // Spot Ingelec 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplbr18eb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLADER18B" }],
    productPhoto: true,
    // Spot Ingelec 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplader18b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLBR24EB" }],
    productPhoto: true,
    // Spot Ingelec 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplbr24eb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLADER24B" }],
    productPhoto: true,
    // Spot Ingelec 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplader24b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGLEDA11B22J232" }],
    productPhoto: true,
    // Spot Ingelec 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingleda11b22j232-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLADEC36B" }],
    productPhoto: true,
    // Spot Ingelec 36W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingpladec36b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGPLADEC36J" }],
    productPhoto: true,
    // Spot Ingelec 36W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingpladec36j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGPLADER36J" }],
    productPhoto: true,
    // Spot Ingelec 36W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingplader36j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLBR03EB" }],
    productPhoto: true,
    // Spot Ingelec 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplbr03eb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGLEDA11B22J221" }],
    productPhoto: true,
    // Spot Ingelec 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingleda11b22j221-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLBR06EB" }],
    productPhoto: true,
    // Spot Ingelec 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplbr06eb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGSLIR7W2B" }],
    productPhoto: true,
    // Spot Ingelec 7W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingslir7w2b-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGSLIR7W2J" }],
    productPhoto: true,
    // Spot Ingelec 7W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingslir7w2j-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGSLIR7W2NB" }],
    productPhoto: true,
    // Spot Ingelec 7W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingslir7w2nb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "INGLEDA11B" }],
    productPhoto: true,
    // Spot Ingelec 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-ingleda11b-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "INGPLC12AB" }],
    productPhoto: true,
    // Spot Ingelec 12W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-ingplc12ab-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP3WECB" }],
    productPhoto: true,
    // Spot Dalia 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp3wecb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP3WECJ" }],
    productPhoto: true,
    // Spot Dalia 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp3wecj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP3WERB" }],
    productPhoto: true,
    // Spot Dalia 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp3werb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP3WERJ" }],
    productPhoto: true,
    // Spot Dalia 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp3werj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP6WECB" }],
    productPhoto: true,
    // Spot Dalia 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp6wecb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP6WECJ" }],
    productPhoto: true,
    // Spot Dalia 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp6wecj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP12WECB" }],
    productPhoto: true,
    // Spot Dalia 12W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp12wecb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP12WECJ" }],
    productPhoto: true,
    // Spot Dalia 12W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp12wecj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP18WECB" }],
    productPhoto: true,
    // Spot Dalia 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp18wecb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP18WECJ" }],
    productPhoto: true,
    // Spot Dalia 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp18wecj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP24WECB" }],
    productPhoto: true,
    // Spot Dalia 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp24wecb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP24WECJ" }],
    productPhoto: true,
    // Spot Dalia 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp24wecj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP24WERB" }],
    productPhoto: true,
    // Spot Dalia 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp24werb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP24WERJ" }],
    productPhoto: true,
    // Spot Dalia 24W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp24werj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH10-11/5WJ" }],
    productPhoto: true,
    // Spot Dalia 5W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-11-5wj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP6WACB" }],
    productPhoto: true,
    // Spot Dalia 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp6wacb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP6WACJ" }],
    productPhoto: true,
    // Spot Dalia 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp6wacj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP6WARB" }],
    productPhoto: true,
    // Spot Dalia 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp6warb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP6WARJ" }],
    productPhoto: true,
    // Spot Dalia 6W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp6warj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP18WACB" }],
    productPhoto: true,
    // Spot Dalia 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp18wacb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP18WACJ" }],
    productPhoto: true,
    // Spot Dalia 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp18wacj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SP18WARB" }],
    productPhoto: true,
    // Spot Dalia 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-sp18warb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SP18WARJ" }],
    productPhoto: true,
    // Spot Dalia 18W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-sp18warj-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH42-27/N3000K" }],
    productPhoto: true,
    // Spot œil de chat 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh42-27-n3000k-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH56-11/N6500K" }],
    productPhoto: true,
    // Spot œil de chat 3W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mh56-11-n6500k-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "454561U" }],
    productPhoto: true,
    // Spot Zenitech 7W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-454561u-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TST1050203557" }],
    productPhoto: true,
    // Spot Eko 12W : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-tst1050203557-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "1050204121" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot Eko à ampoule : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-1050204121-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TST1050203835" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot Eko à ampoule : plusieurs spots identiques au plafond.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-tst1050203835-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TST1050204036" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-tst1050204036-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-7WH" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-7wh-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-8WH" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-8wh-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-9WH" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-9wh-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-7BK" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-7bk-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-8BK" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-8bk-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-9BK" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-9bk-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-6BK" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-6bk-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH56-20BK" }],
    bulb: true,
    lighting: "Ampoule changeable",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh56-20bk-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH42-7/BLC10W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-mh42-7-blc10w-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH42-8/B10W" }],
    lighting: "Lumière bleue",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-mh42-8-b10w-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH42-1/J3W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/spot-mh42-1-j3w-exterieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH62-4B/SE" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mh62-4b-se-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLBLC1W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solblc1w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "SOLJ1W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/spot-solj1w-exterieur-3000-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLB1W" }],
    lighting: "Lumière bleue",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solb1w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-9/9W" },
      { cct: 4000, ref: "MH10-9/9W" },
      { cct: 6500, ref: "MH10-9/9W" },
    ],
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    productPhoto: true,
    // Spot Dalia 3 couleurs (une seule référence, interrupteur) : mise en scène, photo ERP en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-9-9w-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mh10-9-9w-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mh10-9-9w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-10/12W" },
      { cct: 4000, ref: "MH10-10/12W" },
      { cct: 6500, ref: "MH10-10/12W" },
    ],
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    productPhoto: true,
    // Spot Dalia 3 couleurs (une seule référence, interrupteur) : mise en scène, photo ERP en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-10-12w-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mh10-10-12w-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mh10-10-12w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-9/15W" },
      { cct: 4000, ref: "MH10-9/15W" },
      { cct: 6500, ref: "MH10-9/15W" },
    ],
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    productPhoto: true,
    // Spot Dalia 3 couleurs (une seule référence, interrupteur) : mise en scène, photo ERP en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-9-15w-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mh10-9-15w-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mh10-9-15w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-12/15W" },
      { cct: 4000, ref: "MH10-12/15W" },
      { cct: 6500, ref: "MH10-12/15W" },
    ],
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    productPhoto: true,
    // Spot Dalia 3 couleurs (une seule référence, interrupteur) : mise en scène, photo ERP en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-12-15w-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mh10-12-15w-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mh10-12-15w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-13" },
      { cct: 4000, ref: "MH10-13" },
      { cct: 6500, ref: "MH10-13" },
    ],
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    productPhoto: true,
    // Spot Dalia 3 couleurs (une seule référence, interrupteur) : mise en scène, photo ERP en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-13-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mh10-13-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mh10-13-interieur-6500.webp",
      },
    },
  },
  {
    lights: [
      { cct: 3000, ref: "MH10-14" },
      { cct: 4000, ref: "MH10-14" },
      { cct: 6500, ref: "MH10-14" },
    ],
    lighting: "3 couleurs avec l’interrupteur : 3000K, 4000K, 6500K",
    productPhoto: true,
    // Spot Dalia 3 couleurs (une seule référence, interrupteur) : mise en scène, photo ERP en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh10-14-interieur-3000.webp",
        4000: "/catalogue/scenes/spot-mh10-14-interieur-4000.webp",
        6500: "/catalogue/scenes/spot-mh10-14-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "RAIL1MB" }],
    lighting: "Selon les spots posés sur le rail",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-rail1mb-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "RAIL1MN" }],
    lighting: "Selon les spots posés sur le rail",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-rail1mn-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "RAIL2MN" }],
    lighting: "Selon les spots posés sur le rail",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-rail2mn-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH56-3BB20W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mh56-3bb20w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MH42-2BJ20W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/spot-mh42-2bj20w-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH42-19NB10W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mh42-19nb10w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH42-3NB20W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mh42-3nb20w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MH56-3NB20W" }],
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/spot-mh56-3nb20w-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLRGB1W" }],
    lighting: "RGB, couleurs changeantes",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solrgb1w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLR1W" }],
    lighting: "Lumière rouge",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solr1w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLV1W" }],
    lighting: "Lumière verte",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solv1w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLV3W" }],
    lighting: "Lumière verte",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solv3w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "SOLV6W" }],
    lighting: "Lumière verte",
    productPhoto: true,
    // Spot : mise en scène générée, photo ERP gardée en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/spot-solv6w-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "1A/6500K" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-1a-6500k-interieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "2A/3000K" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/ruban-2a-3000k-interieur-3000-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "2A/6500K" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-2a-6500k-interieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "2A/ORANGE" }],
    lighting: "Lumière orange",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/ruban-2a-orange-exterieur-3000-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "2A/RGB" }],
    lighting: "RGB, couleurs changeantes",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-2a-rgb-interieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "2A/ROUGE" }],
    lighting: "Lumière rouge",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/ruban-2a-rouge-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "2A/VERT" }],
    lighting: "Lumière verte",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/ruban-2a-vert-exterieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "2A/VIOLET" }],
    lighting: "Lumière violette",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-2a-violet-interieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-STS6W30-02" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/ruban-mdl-sts6w30-02-interieur-3000-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-SL06W-02/MDL-STS7,5W-04" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-mdl-sl06w-02-mdl-sts7-5w-04-interieur-6500-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "MDL-STS6W30-01" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/ruban-mdl-sts6w30-01-interieur-3000-v2.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-STD9W65-01" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-mdl-std9w65-01-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-SL08W-02" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-mdl-sl08w-02-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-STD12W-02" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-mdl-std12w-02-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "MDL-STD12W-03" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-mdl-std12w-03-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TC/3000K" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/ruban-tc-3000k-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "TC/BLEU" }],
    lighting: "Lumière bleue",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/ruban-tc-bleu-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TC/ORANGE" }],
    lighting: "Lumière orange",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/ruban-tc-orange-exterieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TC/ROUGE" }],
    lighting: "Lumière rouge",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        3000: "/catalogue/scenes/ruban-tc-rouge-interieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "TC/VERT" }],
    lighting: "Lumière verte",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/ruban-tc-vert-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "TR/6500K" }],
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/ruban-tr-6500k-exterieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "TR/BLEU" }],
    lighting: "Lumière bleue",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      interieur: {
        6500: "/catalogue/scenes/ruban-tr-bleu-interieur-6500.webp",
      },
    },
  },
  {
    lights: [{ cct: 3000, ref: "TR/ORANGE" }],
    lighting: "Lumière orange",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        3000: "/catalogue/scenes/ruban-tr-orange-exterieur-3000.webp",
      },
    },
  },
  {
    lights: [{ cct: 6500, ref: "TR/VERT" }],
    lighting: "Lumière verte",
    productPhoto: true,
    // Ruban LED : posé et allumé dans un décor, photo du produit en vignette.
    scenes: {
      exterieur: {
        6500: "/catalogue/scenes/ruban-tr-vert-exterieur-6500.webp",
      },
    },
  },
];

const byRef = new Map<string, LightGroup>();
for (const group of lightGroups) for (const light of group.lights) byRef.set(light.ref, group);

export function lightGroupFor(reference: string): LightGroup | undefined {
  return byRef.get(reference);
}

/** Nom du site suivi du nombre de couleurs de lumière : « Applique LED Volute (2 couleurs dispo) ». */
export function withColourCount(name: string, group: LightGroup | undefined): string {
  const count = group ? new Set(group.lights.map((l) => l.cct)).size : 0;
  // Le nom dit déjà « 3 couleurs » (un seul spot qui change de teinte à l'interrupteur) : on ne le répète pas.
  if (/\d couleurs/i.test(name)) return name;
  return count > 1 ? `${name} (${count} couleurs dispo)` : name;
}

/** Le nom sans « (2 couleurs dispo) », pour y mettre la couleur choisie (devis, WhatsApp). */
export function withoutColourCount(name: string): string {
  return name.replace(/ \(\d+ couleurs dispo\)$/, "");
}

/** Un seul article dont la couleur change avec l'interrupteur (toutes les teintes sous la même référence). */
export function isSwitchable(group: { lights: { ref: string }[] } | { options: { reference: string }[] }): boolean {
  const refs = "lights" in group ? group.lights.map((l) => l.ref) : group.options.map((o) => o.reference);
  return refs.length > 1 && new Set(refs).size === 1;
}

/** La fiche du luminaire porte la première référence du groupe : les autres teintes n'ont pas de carte à elles. */
export function isSecondaryLight(reference: string): boolean {
  const group = byRef.get(reference);
  return Boolean(group && group.lights[0].ref !== reference);
}
