import { usd } from "@/lib/words";
import { jobs } from "./prices";

/**
 * The page clears as you go down it. `water` is the color of each stretch from top to bottom,
 * and `murk` is what's between you and the number on the pool floor, as rgba.
 */
export const green = {
  days: [
    {
      title: "We’ve seen greener.",
      text: "Nobody’s going to ask how it happened. Pumps stop, people travel, summer’s summer. Scroll down and we’ll clear it.",
      water: "linear-gradient(#17300F, #1D3D13 60%, #2C6420)",
      murk: "rgba(34, 66, 22, 0.97)",
      dark: true,
    },
    {
      title: "Shock.",
      text: "A lot of chlorine, all at once, at dusk so the sun can’t eat it. Then every wall and step gets brushed. The frog moves out.",
      water: "linear-gradient(#2C6420, #35792A 70%, #6FA85F)",
      murk: "rgba(62, 132, 46, 0.93)",
      dark: true,
    },
    {
      title: "It turns gray. Good.",
      text: "Gray is what green looks like when it’s given up. The pump runs all day and we wash the filter each time it’s full.",
      water: "linear-gradient(#6FA85F, #9CC293 45%, #C3D9C6)",
      murk: "rgba(158, 190, 160, 0.87)",
    },
    {
      title: "We vacuum. Slowly.",
      text: "Everything that died is lying on the bottom. Rush it and it all gets up again.",
      water: "linear-gradient(#C3D9C6, #D3E6DF 60%, #D6EDEE)",
      murk: "rgba(200, 224, 218, 0.74)",
    },
    {
      title: "Blue from the kitchen.",
      text: "You’ll want to jump in. Please don’t yet. It looks right before it is right, and we go by the numbers.",
      water:
        "linear-gradient(#D6EDEE, color-mix(in srgb, var(--c-shallow) 40%, #ffffff) 60%, color-mix(in srgb, var(--c-shallow) 75%, #ffffff))",
      murk: "rgba(208, 236, 240, 0.44)",
    },
  ],
  button: "Come and look at it",
  done: {
    title: "Everybody in.",
    text: "There’s the 4, and the chlorine’s back to normal. Most green pools take about five days. The really dark ones take nine or ten.",
  },
  drain: {
    title: "Please don’t drain it.",
    paragraphs: [
      "The ground here is full of water. Take the water out of the pool, and the pool can lift out of the ground like a boat. We’re not joking, and it’s very expensive.",
      "Call us first. If yours does need draining, we’ll tell you, and we’ll do it the careful way.",
    ],
  },
  prices: [
    {
      title: `Green, ${usd(jobs.green)}.`,
      text: "Any shade you can still call green. All five days, everything included.",
    },
    {
      title: `“Don’t ask,” ${usd(jobs.dark)}.`,
      text: "Black, brown, or with something living in it. We look first, then we give you one number, and it doesn’t move.",
    },
  ],
  closing: {
    title: "He’d like it blue again.",
    text: "He’s been very patient. Tell us which day we can come and look, and we’ll have him back in by next week.",
  },
};
