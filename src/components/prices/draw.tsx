"use client";

import Link from "next/link";
import { bookHref } from "@/config/site";
import { prices, sizes, trees, usualPool } from "@/content/prices";
import { describe, monthly, whyOf, type PoolShape } from "@/lib/price";
import { usd } from "@/lib/words";
import { setPool, usePool } from "@/components/pool/store";
import { Picks } from "@/components/ui/picks";

const outline =
  "M96 188C96 96 178 60 262 78C330 92 356 128 420 118C500 104 566 128 566 214C566 306 486 340 404 326C340 316 318 286 262 300C176 320 96 288 96 188Z";
/** Across, down, and which way it's pointing. The first four are "a few trees". */
const leaves = [
  [170, 150, 318],
  [500, 170, 130],
  [300, 130, 183],
  [440, 280, 353],
  [210, 250, 333],
  [360, 210, 271],
  [520, 240, 14],
  [140, 210, 238],
  [260, 180, 127],
  [400, 160, 332],
  [330, 270, 26],
  [470, 215, 80],
  [190, 110, 57],
  [290, 230, 190],
];
const greens = ["#0b7f43", "#8a5a1c", "#c98a12"];

/** Draw your pool from above, and the price draws itself. */
export function Draw() {
  const pool = usePool().shape ?? usualPool;
  const set = (change: Partial<PoolShape>) => setPool({ shape: { ...pool, ...change } });
  const zoom = sizes.find((s) => s.slug === pool.size)!.zoom;
  const shown = (i: number) =>
    pool.trees === "none" || (i > 3 && pool.trees !== "oak") ? 0 : i > 3 && pool.screen ? 0.35 : 1;

  return (
    <div className="mt-[clamp(30px,3.4vw,64px)] grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-8 wide:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <svg
        viewBox="52 40 556 332"
        role="img"
        aria-label={`Your pool from above: ${describe(pool)}`}
        className="block w-full overflow-visible"
      >
        <defs>
          <clipPath id="pool-edge">
            <path d={outline} />
          </clipPath>
        </defs>
        <g
          className="origin-[330px_204px] transition-transform duration-600 ease-[cubic-bezier(.3,1.5,.5,1)]"
          style={{ transform: `scale(${zoom})` }}
        >
          <path d={outline} fill="none" strokeWidth="42" className="stroke-ink" />
          <path d={outline} fill="none" strokeWidth="34" className="stroke-white" />
          <g clipPath="url(#pool-edge)" className="isolate">
            <path
              d={outline}
              strokeWidth="22"
              strokeDasharray="9 3"
              className="fill-wade stroke-deep"
            />
            <path d="M330 40C400 120 420 260 380 370H620V30Z" opacity=".4" className="fill-deep" />
            <image
              href="/water/light.jpg"
              x="60"
              y="40"
              width="540"
              height="340"
              preserveAspectRatio="xMidYMid slice"
              className="opacity-50 mix-blend-screen"
            />
            {leaves.map(([x, y, turn], i) => (
              <g
                key={i}
                transform={`translate(${x} ${y}) rotate(${turn}) scale(1.5)`}
                className="transition-opacity duration-400"
                style={{ opacity: shown(i) }}
              >
                <path d="M-13 0Q0 -9 13 0Q0 9 -13 0Z" fill={greens[i % 3]} />
                <path d="M-13 0H16" strokeWidth="1.4" className="stroke-ink" />
              </g>
            ))}
          </g>
        </g>
        <g
          fill="none"
          className="stroke-ink transition-opacity duration-400"
          style={{ opacity: pool.screen ? 1 : 0 }}
        >
          <path
            d="M56 46H604V366H56ZM56 152H604M56 260H604M193 46V366M330 46V366M467 46V366"
            strokeWidth="7"
          />
          <path
            d="M56 99H604M56 206H604M56 313H604M124 46V366M261 46V366M398 46V366M535 46V366"
            strokeWidth="2"
            opacity=".55"
          />
        </g>
      </svg>

      <div className="rounded-[30px] bg-white p-[clamp(24px,2.6vw,42px)] max-wide:-mx-2">
        <p aria-live="polite">
          <span
            key={monthly(pool)}
            className="inline-block animate-pop round text-[clamp(76px,8.6vw,164px)] leading-[0.9]"
          >
            {usd(monthly(pool))}
          </span>{" "}
          <span className="text-lead">a month</span>
        </p>
        <p className="mt-2.5 mb-5.5 min-h-[3em]">{whyOf(pool)}</p>
        <h2 className="text-[20px] font-bold">{prices.size}</h2>
        <Picks
          label="Pool size"
          items={sizes}
          value={pool.size}
          pick={(size) => set({ size })}
          className="mt-3"
        />
        <h2 className="mt-5.5 text-[20px] font-bold">{prices.trees}</h2>
        <Picks
          label="Trees over the pool"
          items={trees}
          value={pool.trees}
          pick={(shade) => set({ trees: shade })}
          className="mt-3"
        />
        <h2 className="mt-5.5 text-[20px] font-bold">{prices.screen}</h2>
        <Picks
          label="Screen enclosure"
          items={[
            { slug: "yes", name: "Yes" },
            { slug: "no", name: "No" },
          ]}
          value={pool.screen ? "yes" : "no"}
          pick={(answer) => set({ screen: answer === "yes" })}
          className="mt-3"
        />
        <Link href={bookHref} className="mt-7 btn">
          Pick a day
        </Link>
      </div>
    </div>
  );
}
