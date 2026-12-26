/*
 * THE FOUR WORLDS. Each product has a studio set in its own colour, made from its
 * campaign photo (public/worlds): "tall" for phones, "wide" for everything else.
 *
 *   <slug>-<shape>.jpg    the set with the product in it
 *   <slug>-<shape>.webp   only the product and what floats around it, same size and place,
 *                         laid on top so the Hindi word can pass behind it
 *
 * `word` is the ingredient's own name, split either side of the product. Positions are in
 * canvas units (1080×1700 and 3000×1100). `left`/`right` are the set's edge colours from top
 * to bottom, so the backdrop carries on seamlessly on very wide screens.
 */

export type Shape = "tall" | "wide";
export type Word = { size: number; y: number; tuck: number };
export type World = {
  /** How you take it: the product's label all over the site. */
  verb: string;
  word: [string, string];
  wordOpacity: number;
  /** Shade behind the text, as r, g, b. */
  deep: string;
  /** Flat colour for tiles and thumbnails. */
  tile: string;
  tall: Word;
  wide: Word;
  left: string[];
  right: string[];
};

export const CANVAS = { tall: { w: 1080, h: 1700, cx: 540 }, wide: { w: 3000, h: 1100, cx: 1900 } } as const;

export const worlds: Record<string, World> = {
  "seabuckthorn-ashwagandha-juice": {
    verb: "Drink",
    word: ["अश्व", "गंधा"],
    wordOpacity: 0.4,
    deep: "122, 34, 0",
    tile: "#C84B0B",
    tall: { size: 300, y: 800, tuck: 60 },
    wide: { size: 390, y: 480, tuck: 58 },
    left: ["#F17729", "#F07527", "#F07527", "#F07023", "#F06D21", "#F37121", "#F47121", "#FB8C34", "#FC8D36"],
    right: ["#B53706", "#B43606", "#E15A16", "#E25A15", "#E55C15", "#EA5E15", "#EB5F15", "#E96C1D", "#E96C1D"],
  },
  "shilajit-drops": {
    verb: "Drop",
    word: ["शिला", "जीत"],
    wordOpacity: 0.36,
    deep: "56, 24, 2",
    tile: "#8F4A0C",
    tall: { size: 252, y: 800, tuck: 34 },
    wide: { size: 322, y: 505, tuck: 36 },
    left: ["#572605", "#5D2C08", "#7B3C0D", "#9B4E11", "#C96F18", "#BB6B1D", "#904C16", "#EBAF5D", "#E5A451"],
    right: ["#572605", "#582706", "#633009", "#6F370C", "#7B3E0E", "#864411", "#924B14", "#DA913B", "#DD943D"],
  },
  "shilajit-gummies": {
    verb: "Chew",
    word: ["शिला", "जीत"],
    wordOpacity: 0.24,
    deep: "12, 6, 3",
    tile: "#5A2110",
    tall: { size: 236, y: 905, tuck: 10 },
    wide: { size: 322, y: 585, tuck: 12 },
    left: ["#050503", "#050503", "#0C0705", "#150E0A", "#231911", "#533218", "#6E441F", "#271D17", "#261D17"],
    right: ["#050503", "#050503", "#070604", "#100C09", "#201811", "#59371B", "#744921", "#1D150E", "#16110C"],
  },
  "hair-oil": {
    verb: "Massage",
    word: ["केश", "तेल"],
    wordOpacity: 0.36,
    deep: "2, 40, 28",
    tile: "#0E4A37",
    tall: { size: 300, y: 775, tuck: 84 },
    wide: { size: 386, y: 465, tuck: 82 },
    left: ["#75B391", "#68AA87", "#4D8C6B", "#366C51", "#1F4D37", "#0B301F", "#488265", "#83BD9D", "#83BD9D"],
    right: ["#0D3624", "#0D3424", "#0D3324", "#2B5E47", "#36795A", "#3F8766", "#26513B", "#335D45", "#4D906F"],
  },
};
