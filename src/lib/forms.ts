import { z } from "zod";
import { book } from "@/content/book";
import { week } from "@/content/crew";
import { looks } from "@/content/looks";
import { sizes, trees } from "@/content/prices";
import { isName, isPhone, isStreet } from "@/lib/checks";
import { nextMornings, todayIn } from "@/lib/dates";

const { problems } = book;

/** Checked again on the server, so nobody can skip the rules on the page. */
export const bookSchema = z.object({
  need: z.enum(
    book.need.choices.map((c) => c.slug),
    problems.need,
  ),
  look: z.enum(
    looks.map((l) => l.slug),
    problems.look,
  ),
  day: z.string().refine((v) => nextMornings(todayIn()).includes(v), problems.day),
  gate: z.enum(
    book.gate.choices.map((c) => c.slug),
    problems.gate,
  ),
  name: z.string().trim().max(40, "That name is too long.").refine(isName, problems.you),
  phone: z.string().trim().max(30).refine(isPhone, problems.you),
  street: z.string().trim().max(120, "That address is too long.").refine(isStreet, problems.you),
  /** Both come from other pages, and both are optional. */
  usual: z.enum(["", ...week.map((w) => w.day)]),
  pool: z
    .object({
      size: z.enum(sizes.map((s) => s.slug)),
      trees: z.enum(trees.map((t) => t.slug)),
      screen: z.boolean(),
    })
    .nullable(),
});

export type BookInput = z.input<typeof bookSchema>;
export type FormResult = { ok: true } | { ok: false; message: string };
