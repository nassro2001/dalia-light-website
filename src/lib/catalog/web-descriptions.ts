// Descriptions du site, quand l'ERP n'en a pas (ou pour préciser un détail technique, comme la douille).
// Provisoire, comme web-names.ts : elles rejoindront l'ERP (bloc « Site web » de la fiche article) avant la mise en ligne.
// Clé : la référence de l'article dans l'ERP.

const etanche = (douille: string, forme: string) =>
  `Globe étanche ${forme}, pour douche, salle de bain ou extérieur. Ampoule changeable, douille ${douille}.`;

const verre = (forme: string) =>
  `Plafonnier en verre décoré, forme ${forme}, au plafond ou au mur, pour chambre, couloir, cuisine ou salon. Ampoule changeable, douille E27.`;

const verre2 = (forme: string) =>
  `Plafonnier en verre décoré à 2 ampoules, forme ${forme}, au plafond ou au mur, pour salon, salle à manger, chambre ou bureau. Ampoules changeables, douille E27.`;

const verre3 = (forme: string) =>
  `Plafonnier en verre décoré à 3 ampoules, forme ${forme}, au plafond ou au mur, pour salon, salle à manger, chambre ou entrée. Ampoules changeables, douille E27.`;

export const webDescriptions: Record<string, string> = {
  // GLOBE 1 AMPOULE (étanches)
  "11-262": etanche("B22", "ovale avec grille de protection"),
  "7101/04A": etanche("B22", "rond"),
  "7121/03A": etanche("E27", "rond, diffuseur à motif diamant"),
  "582301290": etanche("B22", "carré"),
  "7100/04A": etanche("B22", "ovale"),
  "11-264": etanche("B22", "rond noir"),
  // Même globe, seule la douille change.
  "7201V": etanche("B22", "rond en verre") + " Existe aussi en douille E27 (réf. 7221V).",
  "7221V": etanche("E27", "rond en verre") + " Existe aussi en douille B22 (réf. 7201V).",
  // GLOBE 1 AMPOULE (verre)
  "3002/200x200": verre("carré"),
  "4001/250x250": verre("carré"),
  "4004/250x250": verre("carré"),
  "4007/250x250": verre("carré"),
  "4011/250x250": verre("carré"),
  "FX3325/250x250": verre("carré"),
  "FX4005/250x250": verre("carré"),
  "FX4012/250x250": verre("carré"),
  "3001/9": verre("rond"),
  "3002/9": verre("rond"),
  "3003/9": verre("rond"),
  "3004/9": verre("rond"),
  "3005/9": verre("rond"),
  "3005/9-1": verre("rond"),
  "3006/9": verre("rond"),
  "3007/9": verre("rond"),
  "3012/9": verre("rond"),
  "3016/9": verre("rond"),
  "3101/9": verre("rond"),
  "4001/9": verre("rond"),
  "4011/9": verre("rond"),
  "5002/9": verre("rond"),
  "FX3012/9": verre("rond"),
  "FX3015/9": verre("rond"),
  "FX3026/9": verre("rond"),
  // GLOBE 2 AMPOULES
  "3325/300x300": verre2("carré"),
  "3003/300x300": verre2("carré"),
  "4006R/300x300": verre2("carré"),
  "4007/300x300": verre2("carré"),
  "4011/300x300": verre2("carré"),
  "FX4005/300x300": verre2("carré"),
  "3003/12": verre2("rond"),
  "3005/12": verre2("rond"),
  "3005/12-1": verre2("rond"),
  "3101/12": verre2("rond"),
  "FX3026/12": verre2("rond"),
  "3002/12": verre2("rond"),
  "3007/12": verre2("rond"),
  "3016/12": verre2("rond"),
  "4001/12": verre2("rond"),
  "4011/12": verre2("rond"),
  "5002/12": verre2("rond"),
  "FX3012/12": verre2("rond"),
  "FX3015/12": verre2("rond"),
  // GLOBE 3 AMPOULES (verre)
  "3325/400x400": verre3("carré"),
  "4004/400x400": verre3("carré"),
  "4007/400x400": verre3("carré"),
  "4012/400x400": verre3("carré"),
  "3000/16": verre3("rond"),
  "3001/16": verre3("rond"),
  "3002/16": verre3("rond"),
  "3003/16": verre3("rond"),
  "3004/16": verre3("rond"),
  "3005/16": verre3("rond"),
  "3005/16-1": verre3("rond"),
  "3016/16": verre3("rond"),
  "3101/16": verre3("rond"),
  "4001/16": verre3("rond"),
  "4011/16": verre3("rond"),
  "5002/16": verre3("rond"),
  "FX3012/16": verre3("rond"),
  "FX7001/400": verre3("rond"),
  "3002/400x400": verre3("carré"),
  "3002A/400x400": verre3("carré"),
  "3003/400x400": verre3("carré"),
  "4001/400x400": verre3("carré"),
  "4005/400x400": verre3("carré"),
  "FX4011/400x400": verre3("carré"),
  "3006/16": verre3("rond"),
  "FX4006/400x400": verre3("carré"),
  "FX3015/16": verre3("rond"),
  "FX3026/16": verre3("rond"),
  "3007/16": verre3("rond"),
  // GLOBE LED
  "MH66-4BJ": "Globe LED ovale blanc 20W, face opale lisse, à poser au mur ou au plafond : terrasse, balcon, entrée, couloir.",
  "MH66-4BB": "Globe LED ovale blanc 20W, face opale lisse, à poser au mur ou au plafond : terrasse, balcon, entrée, couloir.",
  "8003/15WBJ": "Globe LED ovale 15W à cadre blanc, à poser au mur ou au plafond : cour, terrasse, entrée, couloir.",
  "8003-15WB": "Globe LED ovale 15W à cadre blanc, à poser au mur ou au plafond : cour, terrasse, entrée, couloir.",
  "MH66-20/WW": "Globe LED mural blanc en forme de tonneau, face opale bombée : terrasse, entrée, couloir.",
  "MH66-19/WH": "Globe LED mural blanc en forme de tonneau, face opale bombée : terrasse, entrée, couloir.",
  "FX8001/240x240BK": "Globe LED carré de 24 cm de côté, face opale sur base noire, pour cuisine, couloir, chambre ou entrée.",
  "8001/240x240WH": "Globe LED carré de 24 cm de côté, face opale sur base noire, pour cuisine, couloir, chambre ou entrée.",
  "MH66-18/WW": "Globe LED mural en forme de tonneau, face opale bombée et bords noirs : terrasse, entrée, couloir.",
  "MH66-4/WW": "Globe LED ovale, face opale lisse sur base noire, à poser au mur ou au plafond : balcon, entrée, couloir.",
};
