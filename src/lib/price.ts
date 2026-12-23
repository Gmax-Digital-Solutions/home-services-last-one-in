import {
  prices,
  screenSaves,
  sizes,
  trees,
  usualPool,
  type Size,
  type Trees,
} from "@/content/prices";

export type PoolShape = { size: Size; trees: Trees; screen: boolean };

/** What a month costs for this pool. */
export const monthly = (pool: PoolShape = usualPool) =>
  sizes.find((s) => s.slug === pool.size)!.price +
  trees.find((t) => t.slug === pool.trees)!.adds -
  (pool.screen ? screenSaves : 0);

/** The line under the price. */
export function whyOf({ trees, screen }: PoolShape) {
  const { why } = prices;
  if (trees === "oak") return screen ? why.oakAndScreen : why.oak;
  if (screen) return why.screen;
  return trees === "none" ? why.noTrees : why.usual;
}

/** The pool in words, for the drawing's description and the booking email. */
export const describe = (pool: PoolShape) =>
  [
    sizes.find((s) => s.slug === pool.size)!.name.toLowerCase(),
    `trees: ${trees.find((t) => t.slug === pool.trees)!.name.toLowerCase()}`,
    pool.screen ? "screened in" : "open to the sky",
  ].join(", ");
