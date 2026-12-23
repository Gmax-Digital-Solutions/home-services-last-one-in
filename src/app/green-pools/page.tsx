import type { Metadata } from "next";
import Link from "next/link";
import { bookHref } from "@/config/site";
import { green } from "@/content/green";
import { Port } from "@/components/green/port";
import { Closing } from "@/components/ui/closing";
import { Photo } from "@/components/ui/photo";
import { Sun } from "@/components/water/sun";
import { Water } from "@/components/water/water";

export const metadata: Metadata = {
  title: "Green pools",
  description: "Nobody’s going to ask how it happened. Most green pools take about five days.",
};

export default function GreenPools() {
  const { days, done, drain } = green;
  return (
    <>
      {days.map((d, i) => {
        const Title = i ? "h2" : "h1";
        return (
          <Water key={d.title} day={i || undefined} under={d.dark} style={{ background: d.water }}>
            {!i && <div aria-hidden="true" className="scum opacity-80" />}
            <div className="relative grid items-center gap-x-[clamp(32px,6vw,120px)] gap-y-8 px-gutter py-[clamp(56px,5.6vw,104px)] wide:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <Title className={`round ${i ? "rise text-big" : "text-huge"}`}>{d.title}</Title>
                <p className="mt-5 max-w-[24em] text-lead">{d.text}</p>
                {!i && (
                  <Link href={bookHref} className="mt-7 ml-1.5 btn">
                    {green.button}
                  </Link>
                )}
              </div>
              <Port from={days[Math.max(0, i - 1)].murk} to={d.murk} />
            </div>
          </Water>
        );
      })}

      {/* On phones the photo sits higher, so the 4 shows between the headline and the card. */}
      <Water day={days.length} className="bg-pool">
        <div className="absolute inset-0 overflow-clip">
          <Photo
            image="poolFloor"
            still
            sizes="(width < 901px) 330vw, 100vw"
            className="h-[130%] -translate-y-[23.1%] wide:h-full wide:translate-y-0"
          />
        </div>
        <Sun light={0.42} />
        <div className="relative flex min-h-[680px] flex-col items-start justify-between px-gutter pt-[clamp(56px,5.6vw,104px)] pb-7 wide:block wide:min-h-[clamp(520px,52vw,900px)]">
          <h2 className="rise float round text-huge">{done.title}</h2>
          <p className="mt-7.5 max-w-[21em] rounded-[26px] bg-white px-6 py-4.5 text-lead">
            {done.text}
          </p>
        </div>
      </Water>

      <Water under light={0.2} className="bg-linear-to-b from-deep to-dusk">
        <div className="relative grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-8 px-gutter py-[clamp(64px,6.6vw,124px)] wide:grid-cols-2">
          <div>
            <h2 className="rise round text-big">{drain.title}</h2>
            {drain.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-[25em] text-lead">
                {p}
              </p>
            ))}
          </div>
          <Photo
            image="yellowNoodle"
            sizes="(width < 901px) 90vw, 45vw"
            className="h-[clamp(320px,38vw,700px)] rounded-[34px]"
          />
        </div>
      </Water>

      <section className="grid gap-x-[clamp(32px,5vw,96px)] gap-y-9 bg-pale px-gutter py-[clamp(60px,6vw,112px)] wide:grid-cols-2">
        {green.prices.map((p) => (
          <div key={p.title}>
            <h2 className="round text-big">{p.title}</h2>
            <p className="mt-4 max-w-[24em] text-lead">{p.text}</p>
          </div>
        ))}
      </section>

      <Closing tall image="wetNose" {...green.closing} />
    </>
  );
}
