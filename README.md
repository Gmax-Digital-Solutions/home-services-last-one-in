# Last One In: demo pool care website by GMAX Digital Solutions

Last One In is a **made-up** pool company in Sarasota, Florida. This is a portfolio demo of a
website for Florida home service companies, built so it can become a real one by editing a few files.

> **All content is sample data.** The crew, prices, timings and contact details are invented, and the
> photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

Pool companies sell chlorine and weekly visits. Nobody buys a pool for that. They buy it for the
jump. So **the page is a pool**: you start on the deck, go under the surface, get deeper as you
scroll, and come up for air next to a duck.

- **It gets darker as it gets deeper.** Tile markers on the right say how far down you are.
- **Letters you could hold on to.** Headlines are round and full of air, like pool floats.
- **One green, never in the water.** Buttons are the color of an old folding lawn chair, so they're
  always easy to find.
- **Short and funny, then useful.** It's only serious about safety: nobody swims until the
  chlorine's back to normal, and the gate is always latched.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3080>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                              | Edit                     |
| -------------------------------------- | ------------------------ |
| Name, phone, address, license, booking | `src/config/site.ts`     |
| Colors                                 | `src/config/palettes.ts` |
| Photos                                 | `src/config/images.ts`   |
| Every price                            | `src/content/prices.ts`  |
| The crew and their days                | `src/content/crew.ts`    |
| Wording of every other page            | `src/content/*.ts`       |

## The interactive parts

- **Can we swim yet?** (home): say how the pool looks, then slide through the days, or press "Watch
  it clear". You can swim when you can read the 4 on the floor and the chlorine's back to normal.
- **What wants in your pool?** (Every week): a slider through the year. It starts on this month.
- **Five days, green to blue** (Green pools): the page itself clears as you scroll.
- **Make them jump** (Who's coming): tap one of the crew, or send them all in. The dog scores them.
- **Draw your pool** (Prices): size, trees and a screen change the drawing and the price.
- **The pool that fills up** (Get in): five questions. The water rises and the plan writes itself as
  you answer. Only real mornings are offered, worked out in Florida time, and the server checks every
  answer again.

What visitors say about their pool stays in their own browser, follows them from page to page, and
is sent only if they book.

## Motion

The headline drops in and bobs. Light moves on the pool floor. Rings follow your pointer, and letters
go under when you touch them. Headings come up from under the water, and the page glides as you scroll. Anything off screen
stops moving. Visitors who ask their device for less motion get a still pool.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their company's name and city and switch colors.
It changes only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Blue+Heron+Pools&city=Tampa&palette=flamingo
```

`palette` is `lawnChair`, `flamingo`, `beachBall` or `popsicle`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis
smooth scroll, Zod, and Resend for optional email. Vitest and ESLint for checks. There is no
database.

| Command             | What it does                                                |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                                |
| `npm test`          | Checks colors, photos, prices, the crew, dates and the form |
| `npm run typecheck` | Catches mistakes in the config and content files            |
| `npm run lint`      | Code checks                                                 |
| `npm run build`     | Builds the live version                                     |

## Credits

Photos: see [CREDITS.md](CREDITS.md). Bagel Fat One and Onest are used under the SIL Open Font
License (`src/fonts`).
