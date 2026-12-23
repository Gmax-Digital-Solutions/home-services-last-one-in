/**
 * Every photo on the site. To swap one, put the new file in public/images and change
 * `src`, then update `alt` to describe what is in it. `focus` is the point that stays
 * in view when the photo is cropped (across, then down). Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; focus: string };

export const images = {
  /** The first screen. The page's own water starts where this photo ends, so keep a pool at the bottom of it. */
  stillPool: {
    src: "/images/still-pool.jpg",
    alt: "A still blue pool behind a white house with palms and nobody in it",
    focus: "40% 100%",
  },
  threeJumpers: {
    src: "/images/three-jumpers.jpg",
    alt: "Three grown men jumping into a backyard pool, two of them still in the air",
    focus: "50% 62%",
  },
  flyingDog: {
    src: "/images/flying-dog.jpg",
    alt: "A curly blond dog mid-leap over a pool, chasing an orange toy",
    focus: "36% 50%",
  },
  /** Used four times: the water in front of it clears until the number can be read. See CUSTOMIZE.md before swapping it. */
  poolFloor: {
    src: "/images/pool-floor.jpg",
    alt: "The floor of a pool seen through the water, with 4 FT painted on it",
    focus: "26% 70%",
  },
  longPole: {
    src: "/images/long-pole.jpg",
    alt: "A man in a striped shirt reaching a long pole across a still blue pool under a big sky",
    focus: "55% 100%",
  },
  nightPool: {
    src: "/images/night-pool.jpg",
    alt: "A long pool glowing turquoise beside a house at dusk",
    focus: "20% 82%",
  },
  coolDuck: {
    src: "/images/cool-duck.jpg",
    alt: "A big yellow inflatable duck in sunglasses, floating alone in a bright blue pool",
    focus: "44% 60%",
  },
  leaves: {
    src: "/images/leaves.jpg",
    alt: "A few leaves floating on bright blue pool water",
    focus: "40% 60%",
  },
  floating: {
    src: "/images/floating.jpg",
    alt: "A woman in orange floating on her back in rippling green water, seen from above",
    focus: "50% 50%",
  },
  yellowNoodle: {
    src: "/images/yellow-noodle.jpg",
    alt: "A deep blue pool in half shade with a yellow noodle and a few toys floating in it",
    focus: "40% 40%",
  },
  wetNose: {
    src: "/images/wet-nose.jpg",
    alt: "A wet white dog with its nose right up against the camera",
    focus: "50% 25%",
  },
  backflip: {
    src: "/images/backflip.jpg",
    alt: "A man upside down in mid-air above a backyard pool at sunset",
    focus: "50% 40%",
  },
  buck: {
    src: "/images/buck.jpg",
    alt: "A man with a gray beard, a straw hat and beads, grinning",
    focus: "50% 20%",
  },
  dee: {
    src: "/images/dee.jpg",
    alt: "A laughing woman in orange sunglasses with the wind in her hair",
    focus: "40% 30%",
  },
  marlon: {
    src: "/images/marlon.jpg",
    alt: "A smiling bald man in a leafy patterned shirt, leaning on a rail",
    focus: "45% 20%",
  },
  rafi: {
    src: "/images/rafi.jpg",
    alt: "A young man in sunglasses and a baseball shirt, hands on his hips",
    focus: "50% 14%",
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
