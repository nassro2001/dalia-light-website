// Descriptions du site, quand l'ERP n'en a pas (ou pour préciser un détail technique, comme la douille).
// Provisoire, comme web-names.ts : elles rejoindront l'ERP (bloc « Site web » de la fiche article) avant la mise en ligne.
// Clé : la référence de l'article dans l'ERP.

const etanche = (douille: string, forme: string) =>
  `Globe étanche ${forme}, pour douche, salle de bain ou extérieur. Ampoule changeable, douille ${douille}.`;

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
};
