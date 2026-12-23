"use client";

import { crewPage, usualDay, week, whoOn } from "@/content/crew";
import { setPool, usePool } from "@/components/pool/store";
import { useSwap } from "@/components/motion/use-swap";
import { Picks } from "@/components/ui/picks";
import { Photo } from "@/components/ui/photo";

const days = week.map((w) => ({ slug: w.day, name: w.day }));

/** Pick a day and see whose it is. The day goes along to the booking page. */
export function Days() {
  const day = usePool().usual || usualDay;
  const person = whoOn(day)!;
  const box = useSwap<HTMLDivElement>(person.slug);
  const { same } = crewPage;
  return (
    <div className="relative grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-8 px-gutter pt-[clamp(76px,7.6vw,144px)] pb-gap wide:grid-cols-2">
      <div>
        <h2 className="rise round text-big">{same.title}</h2>
        <p className="mt-5 mb-6 max-w-[24em] text-lead">{same.text}</p>
        <Picks label="Your day" items={days} value={day} pick={(usual) => setPool({ usual })} />
      </div>
      <div ref={box} aria-live="polite" className="flex items-center gap-[clamp(20px,3vw,48px)]">
        <Photo
          image={person.image}
          alt=""
          still
          sizes="(width < 901px) 40vw, 18vw"
          className="aspect-square w-[clamp(130px,17vw,270px)] flex-none rounded-full border-8 border-white"
        />
        <p className="round text-big">{same.yours.replace("{name}", person.name)}</p>
      </div>
    </div>
  );
}
