import { site } from "@/config/site";
import { book } from "@/content/book";
import { whoOn } from "@/content/crew";
import type { Look } from "@/content/looks";
import { sayLong, type Day } from "./dates";
import { monthly, type PoolShape } from "./price";
import { usd } from "./words";

export type Answers = {
  day: Day | "";
  look: Look | "";
  need: string;
  gate: string;
  /** The weekday they liked on Who's coming, if they picked one. */
  usual: string;
  /** Their pool, if they described it on Prices. */
  pool: PoolShape | null;
};

/** The booking as a few short sentences. It writes itself as people answer. */
export function planOf({ day, look, need, gate, usual, pool }: Answers) {
  const person = whoOn(usual);
  const every =
    person || pool
      ? `Then ${person ? `${person.name}, every ${usual}` : "every week"}${pool ? `, for ${usd(monthly(pool))} a month` : ""}.`
      : book.need.choices[0].then;
  const next =
    need === "week"
      ? every
      : book.need.choices
          .find((c) => c.slug === need)
          ?.then.replace("{days}", look === "ask" ? "nine" : "five");
  return [
    day ? `${sayLong(day)}, ${site.booking.window}.` : book.day.soon,
    look && book.look.then[look],
    next,
    book.gate.choices.find((c) => c.slug === gate)?.then,
  ]
    .filter(Boolean)
    .join(" ");
}
