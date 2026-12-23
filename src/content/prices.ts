import { usd } from "@/lib/words";

/**
 * Every price on the site. Change a number here and it changes everywhere: the first page,
 * Green pools, Prices, and the plan on the booking page.
 */
export const sizes = [
  { slug: "little", name: "Little", price: 145, zoom: 0.72 },
  { slug: "regular", name: "Regular", price: 160, zoom: 0.87 },
  { slug: "big", name: "Big", price: 195, zoom: 1.01 },
] as const;

/** `adds` is what each kind of shade adds to a month. */
export const trees = [
  { slug: "none", name: "None", adds: 0 },
  { slug: "few", name: "A few", adds: 5 },
  { slug: "oak", name: "A whole oak", adds: 25 },
] as const;

/** What a screen takes off a month. */
export const screenSaves = 10;

export const jobs = { green: 385, dark: 585, party: 120, saltCell: 65 };

export type Size = (typeof sizes)[number]["slug"];
export type Trees = (typeof trees)[number]["slug"];
/** The pool the page starts with, and the price on the first page. */
export const usualPool: { size: Size; trees: Trees; screen: boolean } = {
  size: "regular",
  trees: "few",
  screen: false,
};

const more = trees[2].adds - trees[1].adds;

export const prices = {
  title: "Same in July.",
  lead: "Summer’s when pools misbehave, so summer’s when some companies charge more. Ours is one price, all year. Draw us your pool and see it.",
  size: "How big is it?",
  trees: "Any trees over it?",
  screen: "Is it screened in?",
  /** The line under the price. */
  why: {
    usual: "All the visits, all the chemicals, all year.",
    noTrees: "No trees? You’ve made somebody’s Thursday.",
    oak: `That oak’s beautiful. It’s also a part-time job, so it’s ${usd(more)} more than a few trees.`,
    screen: `The screen does some of the work, so we take ${usd(screenSaves)} off.`,
    oakAndScreen: "The screen keeps most of the oak out. The oak keeps trying.",
  },
  others: {
    title: "Everything else has a price, too.",
    lead: "We tell you first and wait for a yes. No surprises, except the good kind.",
    list: [
      {
        name: "Turning green to blue",
        price: usd(jobs.green),
        text: `About five days. Really dark ones are ${usd(jobs.dark)}.`,
      },
      {
        name: "One visit before a party",
        price: usd(jobs.party),
        text: "Even if you never call us again. No hard feelings.",
      },
      {
        name: "Finding out why it’s noisy",
        price: "$0",
        text: "We’ll listen to your pump while we’re there.",
      },
      {
        name: "A new pump, fitted",
        price: "[price]",
        text: "The quiet kind. It’ll use less power, as well.",
      },
      {
        name: "Getting the salt cell clean",
        price: usd(jobs.saltCell),
        text: "If you have a salt pool, it needs this twice a year.",
      },
    ],
  },
  stop: {
    title: "Stop whenever you like.",
    text: "There’s no contract. If you sell the house, move away or fall out with the water, send us a text. We’ll do one last visit and leave it nice.",
  },
  closing: {
    title: "He doesn’t pay a thing.",
    text: "And he’s in there every day. Pick a day and get some value out of it.",
  },
};
