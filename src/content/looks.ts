/**
 * "Can we swim yet?" on the first page, and "What does it look like?" when booking.
 * Each list of notes is one line a day, starting today. The last one is the day people can
 * swim, so it has to say the chlorine's back to normal.
 */
const go = "There’s the 4, and the chlorine’s back to normal. Go on.";

export const looks = [
  {
    slug: "clear",
    name: "Clear",
    notes: ["You can read the 4 from here. We’d check the numbers and get out of your way."],
  },
  {
    slug: "cloudy",
    name: "Cloudy",
    notes: [
      "There’s a floor down there somewhere.",
      "We test it, balance it and wash out the filter.",
      go,
    ],
  },
  {
    slug: "green",
    name: "Green",
    notes: [
      "It’s a pond. Somewhere, a frog is telling his friends.",
      "We shock it and brush every wall.",
      "The green lets go. It turns cloudy, which is good news.",
      "We vacuum the bottom and wash the filter, twice.",
      "Blue from the kitchen. Still a bit soft up close.",
      go,
    ],
  },
  {
    slug: "ask",
    name: "Don’t ask",
    notes: [
      "We’ve seen worse. Not often.",
      "Out come the leaves, by the bucket.",
      "First shock. It goes from black to green, and we all cheer.",
      "Every wall gets brushed, and then brushed again.",
      "Green turns to gray. Gray is progress.",
      "The filter comes apart, gets cleaned and goes back.",
      "We vacuum the bottom, very slowly.",
      "You’d call it blue from the kitchen.",
      "Nearly. The 4 looks like it might be a 9.",
      go,
    ],
  },
] as const;

export type Look = (typeof looks)[number]["slug"];
export const findLook = (slug: string) => looks.find((l) => l.slug === slug);
