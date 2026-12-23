export const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export type Letter = { char: string; n: number };
/** Splits lines into words and letters. `n` counts the letters, so each can move a moment after the last. */
export function lettersOf(lines: readonly string[]): Letter[][][] {
  const words = lines.flatMap((line) => line.split(" "));
  const starts = words.map((_, i) => words.slice(0, i).join("").length);
  let at = 0;
  return lines.map((line) =>
    line.split(" ").map((word) => {
      const start = starts[at++];
      return [...word].map((char, i) => ({ char, n: start + i }));
    }),
  );
}
