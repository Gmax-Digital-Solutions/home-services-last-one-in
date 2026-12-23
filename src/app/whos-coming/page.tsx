import type { Metadata } from "next";
import { crew, crewPage } from "@/content/crew";
import { Days } from "@/components/crew/days";
import { Jump } from "@/components/crew/jump";
import { Closing } from "@/components/ui/closing";
import { Photo } from "@/components/ui/photo";
import { Water } from "@/components/water/water";

export const metadata: Metadata = {
  title: "Who’s coming",
  description: "Pick your day and you’ve picked your person. Same face at the gate every week.",
};

export default function WhosComing() {
  return (
    <>
      <Jump />

      <Water light={0.3} feet={5} className="bg-linear-to-b from-wade to-pool">
        <div className="relative grid gap-x-[clamp(20px,2.4vw,44px)] gap-y-11 px-gutter pt-[clamp(80px,7vw,132px)] pb-gap min-[641px]:grid-cols-2 min-[1101px]:grid-cols-4">
          {crew.map((c) => (
            <article key={c.slug}>
              <Photo
                image={c.image}
                sizes="(width < 641px) 90vw, (width < 1101px) 45vw, 22vw"
                className="aspect-4/5 rounded-[34px]"
              />
              <h2 className="mt-5 round text-big">{c.name}</h2>
              <p className="mt-1 font-bold">{c.when}</p>
              <p className="mt-3 max-w-[27em]">{c.text}</p>
              <p className="mt-3 font-bold">
                Cannonball: {c.score}. {c.verdict}
              </p>
            </article>
          ))}
        </div>
      </Water>

      <Water under light={0.2} feet={6} className="bg-linear-to-b from-deep to-dusk">
        <Days />
      </Water>

      <section className="grid gap-x-[clamp(32px,5vw,96px)] gap-y-9 bg-pale px-gutter py-[clamp(60px,6vw,112px)] wide:grid-cols-2">
        {[crewPage.gate, crewPage.grownUp].map((s) => (
          <div key={s.title}>
            <h2 className="round text-big">{s.title}</h2>
            <p className="mt-4 max-w-[25em] text-lead">{s.text}</p>
          </div>
        ))}
      </section>

      <Closing image="backflip" {...crewPage.closing} />
    </>
  );
}
