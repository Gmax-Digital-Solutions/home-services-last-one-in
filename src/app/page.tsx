import Link from "next/link";
import { bookHref } from "@/config/site";
import { home } from "@/content/home";
import { monthly } from "@/lib/price";
import { usd } from "@/lib/words";
import { Fill } from "@/components/demo/company";
import { Swim } from "@/components/home/swim";
import { Closing } from "@/components/ui/closing";
import { Photo } from "@/components/ui/photo";
import { Sun } from "@/components/water/sun";
import { Floats, Water, Wave } from "@/components/water/water";

const wide = "h-[clamp(330px,56vw,980px)]";
const beside = "grid items-end gap-x-[clamp(32px,5vw,96px)] gap-y-8 px-gutter wide:grid-cols-2";

export default function Home() {
  const { jump, dog, visit, night } = home;
  return (
    <>
      <section className="relative bg-wade">
        <Photo
          image="stillPool"
          preload
          still
          sizes="(width < 901px) 130vw, 100vw"
          className="h-[clamp(330px,39vw,780px)]"
        />
        <div data-wet="" className="surface">
          <Wave className="top-[13px] fill-shallow" />
          <div aria-hidden="true" className="surface-water">
            <Sun light={0.62} />
          </div>
          <div className="px-gutter pb-[clamp(56px,5.4vw,104px)]">
            <h1 className="float relative min-h-[2.8em] round text-huge wide:min-h-[1.9em]">
              <Floats lines={home.title} />
            </h1>
            <div className="relative z-3 mt-[clamp(26px,2.8vw,50px)] flex flex-wrap items-center gap-x-[clamp(32px,5vw,90px)] gap-y-6.5">
              <p className="max-w-[23em] text-lead">
                <Fill text={home.lead} />
              </p>
              <Link href={bookHref} className="btn">
                {home.button}
              </Link>
            </div>
          </div>
          {/* Thin water over the bottom half of the headline. */}
          <div aria-hidden="true" className="waterline">
            <Wave className="top-0 fill-shallow" />
          </div>
        </div>
      </section>

      <Water light={0.5} feet={3} className="bg-linear-to-b from-wade to-pool">
        <div
          className={`relative pt-[clamp(60px,6.4vw,124px)] pb-[clamp(36px,3.6vw,68px)] ${beside}`}
        >
          <h2 className="rise round text-huge">{jump.title}</h2>
          <p className="max-w-[25em] text-lead wide:pr-[clamp(0px,8vw,130px)]">{jump.text}</p>
        </div>
        <div aria-hidden="true" className="tiles relative" />
        <Photo image="threeJumpers" sizes="(width < 901px) 130vw, 100vw" className={wide} />
        <div className="relative grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-8 pt-[clamp(56px,6vw,120px)] pb-gap wide:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] wide:pr-gutter">
          <Photo
            image="flyingDog"
            sizes="(width < 901px) 120vw, 60vw"
            className="h-[clamp(300px,38vw,720px)] rounded-r-[34px] max-wide:w-[94%]"
          />
          <div className="max-wide:px-gutter">
            <h2 className="rise round text-big">{dog.title}</h2>
            <p className="mt-5 max-w-[24em] text-lead">{dog.text}</p>
          </div>
        </div>
      </Water>

      <Swim />

      <Water under light={0.2} feet={6} className="bg-linear-to-b from-deep to-dusk">
        <div className="relative grid gap-x-[clamp(32px,5vw,96px)] gap-y-8 px-gutter pt-[clamp(76px,8vw,150px)] pb-gap wide:grid-cols-2">
          <div>
            <h2 className="rise round text-big">{visit.title}</h2>
            <p className="mt-5 mb-7.5 max-w-[24em] text-lead">{visit.text}</p>
            <ul>
              {visit.jobs.map(([job, text]) => (
                <li
                  key={job}
                  className="grid items-baseline gap-x-5 gap-y-0.5 py-[11px] wide:grid-cols-[clamp(5.2em,8.6vw,158px)_minmax(0,1fr)]"
                >
                  <span className="round text-mid">{job}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7.5 mb-7 max-w-[24em] text-lead">
              <strong className="font-bold">{usd(monthly())} a month.</strong> {visit.price}
            </p>
            <Link href="/prices" className="ml-1.5 btn">
              {visit.button}
            </Link>
          </div>
          <Photo
            image="longPole"
            sizes="(width < 901px) 90vw, 45vw"
            className="h-[116vw] rounded-[34px] wide:h-full wide:max-h-[1020px] wide:min-h-[560px]"
          />
        </div>
      </Water>

      <Water under light={0.14} feet={8} className="bg-linear-to-b from-dusk to-bottom">
        <div
          className={`relative pt-[clamp(60px,6.4vw,124px)] pb-[clamp(36px,3.6vw,68px)] ${beside}`}
        >
          <h2 className="rise round text-huge">{night.title}</h2>
          <p className="max-w-[24em] text-lead wide:pr-[clamp(0px,8vw,130px)]">{night.text}</p>
        </div>
        <Photo image="nightPool" sizes="(width < 901px) 130vw, 100vw" className={wide} />
      </Water>

      <Closing image="coolDuck" {...home.closing} />
    </>
  );
}
