import { looks, type Look } from "@/content/looks";

type Color = [r: number, g: number, b: number, a: number];
/** Dark, then green, then milky, then clear. */
const stages: Record<Look, Color[]> = {
  clear: [[255, 255, 255, 0]],
  cloudy: [
    [221, 238, 236, 0.9],
    [221, 238, 236, 0.52],
    [221, 240, 244, 0],
  ],
  green: [
    [58, 128, 40, 0.97],
    [96, 158, 92, 0.92],
    [190, 218, 206, 0.84],
    [208, 234, 234, 0.56],
    [214, 240, 244, 0],
  ],
  ask: [
    [27, 48, 22, 0.985],
    [58, 122, 44, 0.95],
    [150, 176, 150, 0.88],
    [206, 230, 230, 0.62],
    [214, 240, 244, 0],
  ],
};

/** The color between two stages. `far` runs from 0 (today) to 1 (clear). */
function murkAt(look: Look, far: number) {
  const list = stages[look];
  const x = far * (list.length - 1);
  const from = Math.min(list.length - 1, Math.floor(x));
  const to = Math.min(list.length - 1, from + 1);
  const [r, g, b, a] = list[from].map((v, i) => v + (list[to][i] - v) * (x - from));
  return `rgba(${[r, g, b].map(Math.round).join(", ")}, ${a.toFixed(3)})`;
}

/** How a pool looks, and whether anybody can swim, so many days after we start. */
export function waterOn(look: Look, day: number) {
  const { notes } = looks.find((l) => l.slug === look)!;
  const last = notes.length - 1;
  const at = Math.max(0, Math.min(day, last));
  const far = last ? at / last : 1;
  const dirty = look === "green" || look === "ask";
  const verdict = !last
    ? "Get in, then."
    : at === last
      ? "Everybody in."
      : at === 0
        ? dirty
          ? "Absolutely not."
          : "Not quite."
        : far < 0.5
          ? "Not yet."
          : "So close.";
  return {
    day: at,
    last,
    far,
    verdict,
    note: notes[at],
    murk: murkAt(look, far),
    /** Patches of algae, gone well before the water is clear. */
    scum: dirty ? Math.max(0, 1 - far * 2.4) : 0,
    /** Sunlight only reaches the floor once the water lets it. */
    light: 0.42 * far * far,
  };
}
