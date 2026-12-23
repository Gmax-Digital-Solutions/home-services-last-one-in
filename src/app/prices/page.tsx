import type { Metadata } from "next";
import { prices } from "@/content/prices";
import { Draw } from "@/components/prices/draw";
import { Closing } from "@/components/ui/closing";
import { Water } from "@/components/water/water";

export const metadata: Metadata = {
  title: "Prices",
  description: "One price, the same all year. Draw us your pool and see it.",
};

export default function Prices() {
  const { others, stop } = prices;
  return (
    <>
      <section className="bg-pale px-gutter pt-[clamp(40px,4.4vw,84px)] pb-gap-s">
        <h1 className="round text-huge">{prices.title}</h1>
        <p className="mt-5 max-w-[28em] text-lead">{prices.lead}</p>
        <Draw />
      </section>

      <Water light={0.3} feet={5} className="bg-linear-to-b from-wade to-pool">
        <div className="relative px-gutter pt-[clamp(70px,6.6vw,124px)] pb-[clamp(60px,6.6vw,124px)]">
          <h2 className="rise round text-big max-wide:mr-12">{others.title}</h2>
          <p className="mt-4 max-w-[28em] text-lead">{others.lead}</p>
          <dl className="mt-8.5">
            {others.list.map((item) => (
              <div
                key={item.name}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-7 gap-y-1.5 py-4 wide:grid-cols-[minmax(0,1.3fr)_minmax(0,.5fr)_minmax(0,1.4fr)]"
              >
                <dt className="round text-mid">{item.name}</dt>
                <dd className="round text-mid">{item.price}</dd>
                <dd className="max-wide:col-span-full">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Water>

      <Water under light={0.2} feet={6} className="bg-linear-to-b from-deep to-dusk">
        <div className="relative grid items-end gap-x-[clamp(32px,5vw,96px)] gap-y-8 px-gutter pt-[clamp(76px,7vw,132px)] pb-[clamp(64px,6.6vw,124px)] wide:grid-cols-2">
          <h2 className="rise round text-huge">{stop.title}</h2>
          <p className="max-w-[24em] text-lead">{stop.text}</p>
        </div>
      </Water>

      <Closing image="coolDuck" {...prices.closing} />
    </>
  );
}
