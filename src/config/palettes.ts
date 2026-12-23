/**
 * Color sets. Pick one in site.ts, or copy a block here and change the values.
 * `npm test` checks that every pairing the site uses stays readable (WCAG AA).
 */
export type Palette = {
  label: string;
  /** Words, and the edges of anything that floats. */
  ink: string;
  /** Dry land that isn't white. */
  pale: string;
  /** The water, from 3 feet down to 8. Each one is darker than the last. */
  shallow: string;
  wade: string;
  pool: string;
  deep: string;
  dusk: string;
  bottom: string;
  /** Every button, and the woven strip above the footer. Never a color the water uses. */
  chair: string;
};

const sets = {
  lawnChair: {
    label: "Lawn chair",
    ink: "#07203F",
    pale: "#DDF4FB",
    shallow: "#62D2EC",
    wade: "#4CC6E6",
    pool: "#2DB4DF",
    deep: "#0A64AE",
    dusk: "#0A5799",
    bottom: "#08305F",
    chair: "#0B7F43",
  },
  flamingo: {
    label: "Flamingo",
    ink: "#07303A",
    pale: "#DDF6F3",
    shallow: "#70DDD6",
    wade: "#58D0CB",
    pool: "#38BFC0",
    deep: "#0A6C80",
    dusk: "#0A5D70",
    bottom: "#073846",
    chair: "#C81D62",
  },
  beachBall: {
    label: "Beach ball",
    ink: "#101F4A",
    pale: "#E3F0FD",
    shallow: "#83CDF8",
    wade: "#6CBFF3",
    pool: "#4FACEC",
    deep: "#1F52BC",
    dusk: "#1C46A3",
    bottom: "#152C6C",
    chair: "#C9241B",
  },
  popsicle: {
    label: "Popsicle",
    ink: "#06332F",
    pale: "#E0F6EC",
    shallow: "#82E3C6",
    wade: "#66D5B7",
    pool: "#42C3A6",
    deep: "#0B7063",
    dusk: "#0A6156",
    bottom: "#073F3A",
    chair: "#B84500",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const variables = (palette: Palette) =>
  Object.entries(palette)
    .filter(([, value]) => value.startsWith("#"))
    .map(([key, value]) => `--c-${key}:${value}`)
    .join(";");

/** The chosen set as CSS. The demo also carries the others, for the "Make it yours" panel. */
export const paletteCss = (chosen: PaletteId, all: boolean) =>
  [
    `:root{${variables(palettes[chosen])}}`,
    ...(all
      ? paletteIds.map((id) => `:root[data-palette="${id}"]{${variables(palettes[id])}}`)
      : []),
  ].join("");
