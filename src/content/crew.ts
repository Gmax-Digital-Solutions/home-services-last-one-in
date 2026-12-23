import type { ImageKey } from "@/config/images";

/** The crew. `week` below decides whose day is whose. */
export const crew = [
  {
    slug: "buck",
    name: "Buck",
    image: "buck",
    when: "Mondays and Tuesdays",
    text: "Thirty years of pools and he still gets excited about a clean filter. Will tell you the best fishing pier in the county, then ask you not to tell anyone.",
    score: "9.6",
    verdict: "Technically a wave.",
  },
  {
    slug: "dee",
    name: "Dee",
    image: "dee",
    when: "Wednesdays and Thursdays",
    text: "Used to teach swimming, so she looks at your steps, your drain cover and your gate before she looks at your water.",
    score: "9.1",
    verdict: "No splash wasted.",
  },
  {
    slug: "marlon",
    name: "Marlon",
    image: "marlon",
    when: "Fridays, and anything noisy",
    text: "Can hear what’s wrong with a pump from the driveway. Wears a different shirt every visit and hopes you’ll say something.",
    score: "8.8",
    verdict: "Points off for the shirt.",
  },
  {
    slug: "rafi",
    name: "Rafi",
    image: "rafi",
    when: "Wherever it’s green",
    text: "Does nearly all our green ones. Has met nine frogs, two turtles and one very calm snake.",
    score: "9.9",
    verdict: "They heard it in Venice.",
  },
] as const satisfies readonly {
  slug: string;
  name: string;
  image: ImageKey;
  when: string;
  text: string;
  score: string;
  verdict: string;
}[];

export type CrewSlug = (typeof crew)[number]["slug"];

export const week = [
  { day: "Monday", who: "buck" },
  { day: "Tuesday", who: "buck" },
  { day: "Wednesday", who: "dee" },
  { day: "Thursday", who: "dee" },
  { day: "Friday", who: "marlon" },
] as const satisfies readonly { day: string; who: CrewSlug }[];

export type Weekday = (typeof week)[number]["day"];
/** The day in the first page's headline. Every week and Who's coming start with it, too. */
export const usualDay: Weekday = "Thursday";
export const whoOn = (day: string) => {
  const slot = week.find((w) => w.day === day);
  return crew.find((c) => c.slug === slot?.who);
};

export const crewPage = {
  title: "Hired for their cannonballs.",
  lead: "Also for turning up when they say, and knowing what they’re looking at. But mostly the cannonballs.",
  jump: "Make them jump",
  out: "Out you get",
  /** What's under the pool: before, after somebody gets out, and after everybody does. */
  before: "Scored by the dog.",
  again: "{name} wants another go.",
  allAgain: "Again? They’d love to.",
  same: {
    title: "Same face, every week.",
    text: "Pick your day and you’ve picked your person. Your dog only has to learn one smell.",
    yours: "{name}’s yours.",
  },
  gate: {
    title: "About your gate code.",
    text: "You tell one of us, on the phone. We’ll never ask for it in a form, an email or a text, so if somebody does, it isn’t us.",
  },
  grownUp: {
    title: "The grown-up bit.",
    text: "Pool contractor license [number]. Insured by [insurer]. Everyone on this page has had [background check], and so has the van.",
  },
  closing: {
    title: "They’ve been practicing.",
    text: "Pick a day, and one of them will be round to look at your pool. They’ll try not to look at it like that.",
  },
};
