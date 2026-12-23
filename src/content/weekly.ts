import { usualDay, whoOn } from "./crew";

export const weekly = {
  title: "You do nothing. Every week.",
  lead: "Same day, same person, twenty minutes. You find out we’ve been because the pool looks like that again.",
  year: {
    title: "What wants in your pool?",
    same: "Same price in all twelve.",
    /** January first. The slider starts on the month it is now. */
    months: [
      ["January", "Cold water.", "Nobody goes in, so nobody looks. We look."],
      [
        "February",
        "Oak leaves.",
        "Live oaks drop theirs now, all at once, while everybody else’s trees are asleep.",
      ],
      [
        "March",
        "Pollen.",
        "A yellow film on the water, and on every car in the street. We skim one of those.",
      ],
      [
        "April",
        "Your visitors.",
        "Eleven people, two dogs and a whole lot of sunscreen. We give the chlorine a hand.",
      ],
      ["May", "Lovebugs.", "They arrive in pairs. They leave in our net."],
      ["June", "The first big storm.", "Rain thins everything out. We put back what it took."],
      ["July", "Algae.", "Hot sun and warm rain can turn a pool green in a few days. Not yours."],
      [
        "August",
        "Rain, at about four.",
        "And tomorrow, at about four. We keep the water where the pump likes it.",
      ],
      [
        "September",
        "A hurricane, maybe.",
        "We’ll text you the list: chairs inside, power off, and please don’t drain it. Then we come back as soon as the roads are open.",
      ],
      ["October", "Nothing much.", "Warm water, no bugs. Get in. We’ll work around you."],
      ["November", "Pine needles.", "They head straight for the pump basket. So do we."],
      [
        "December",
        "Your in-laws.",
        "We’ll come the day before. Say nothing. They’ll think it always looks like this.",
      ],
    ],
  },
  text: {
    title: "The only text you’ll get.",
    paragraphs: [
      "One photo and one line, after every visit. There’s no app, no portal, and no password you’ll forget by Friday.",
      "If something’s wrong, the line’s a bit longer, and there’s a price in it. Nothing gets fixed until you say yes.",
    ],
    phone: {
      when: `${usualDay}, 10:22`,
      from: `You’re good. I can read the 4 from the gate. Gate’s latched. ${whoOn(usualDay)?.name}`,
      reply: "Can we get in now?",
      last: "Why are you still typing",
    },
  },
  included: {
    title: "What’s in it.",
    list: [
      "Every visit, every week of the year",
      "All the chlorine, acid, salt and the rest",
      "Skimming, brushing and vacuuming",
      "Baskets emptied and filters washed",
      "The photo, and the line",
    ],
  },
  extra: {
    title: "What isn’t.",
    list: [
      "New pumps, heaters and lights",
      "Leaks, and finding them",
      "Tile, plaster and big repairs",
      "Getting your sunglasses off the bottom. Fine, that one’s in it.",
    ],
  },
  button: "See the prices",
  closing: {
    title: "Your half of the job.",
    text: "This is all of it. Tell us which day suits you and we’ll do the other half.",
  },
};
