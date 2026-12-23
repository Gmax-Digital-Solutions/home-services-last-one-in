import type { Metadata } from "next";
import Link from "next/link";
import { weekly } from "@/content/weekly";
import { Months } from "@/components/weekly/months";
import { Closing } from "@/components/ui/closing";
import { Photo } from "@/components/ui/photo";
import { Top } from "@/components/ui/top";
import { Water } from "@/components/water/water";

export const metadata: Metadata = {
  title: "Every week",
  description: "Same day, same person, twenty minutes, and one text with a photo when it’s done.",
};

const bubble = "mt-2.5 w-fit max-w-[88%] rounded-[28px] px-4.75 py-3.25";

export default function EveryWeek() {
  const { text, included, extra } = weekly;
  return (
    <>
      <Top title={weekly.title} lead={weekly.lead} />
      <div aria-hidden="true" className="tiles" />
      <Months />

      <Water under light={0.2} feet={6} className="bg-linear-to-b from-deep to-dusk">
        <div className="relative grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-8 px-gutter pt-[clamp(76px,7.6vw,144px)] pb-gap wide:grid-cols-2">
          <div>
            <h2 className="rise round text-big">{text.title}</h2>
            {text.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-[24em] text-lead">
                {p}
              </p>
            ))}
          </div>
          <div className="w-[min(100%,420px)] justify-self-center rounded-[46px] border-8 border-ink bg-white px-6 pt-7.5 pb-8.5 text-ink">
            <p className="mb-3.5 font-semibold">{text.phone.when}</p>
            <div className={`rounded-bl-lg bg-pale ${bubble} w-[88%]! p-2!`}>
              <Photo
                image="poolFloor"
                still
                alt="The pool floor, with 4 FT easy to read"
                sizes="380px"
                className="h-[230px] rounded-[22px]"
                imageClassName="object-[26%_74%]!"
              />
            </div>
            <p className={`rounded-bl-lg bg-pale ${bubble}`}>{text.phone.from}</p>
            <p className={`ml-auto rounded-br-lg bg-deep text-white ${bubble}`}>
              {text.phone.reply}
            </p>
            <p className={`rounded-bl-lg bg-pale ${bubble}`}>{text.phone.last}</p>
          </div>
        </div>
      </Water>

      <Water under light={0.15} feet={8} className="bg-linear-to-b from-dusk to-bottom">
        <div className="relative px-gutter py-[clamp(70px,6.6vw,124px)]">
          <div className="grid gap-x-[clamp(32px,5vw,96px)] gap-y-9 wide:grid-cols-2">
            {[included, extra].map((side) => (
              <div key={side.title}>
                <h2 className="rise round text-big">{side.title}</h2>
                <ul className="mt-4 text-lead">
                  {side.list.map((item) => (
                    <li key={item} className="py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/prices" className="mt-8.5 ml-1.5 btn">
            {weekly.button}
          </Link>
        </div>
      </Water>

      <Closing image="floating" {...weekly.closing} />
    </>
  );
}
