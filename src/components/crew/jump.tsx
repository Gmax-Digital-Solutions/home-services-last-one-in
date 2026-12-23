"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { images } from "@/config/images";
import { crew, crewPage, type CrewSlug } from "@/content/crew";
import { Sun } from "@/components/water/sun";
import { splash } from "@/components/water/ripples";
import { Wave } from "@/components/water/water";

/** The crew at the edge of the pool. Tap one, or the button, and in they go. */
export function Jump() {
  const [wet, setWet] = useState<CrewSlug[]>([]);
  const [call, setCall] = useState<string>(crewPage.before);
  const balls = useRef(new Map<CrewSlug, HTMLButtonElement>());
  const inTheAir = useRef(new Set<CrewSlug>());
  const everybody = wet.length === crew.length;

  function jump(slug: CrewSlug, delay = 0) {
    const ball = balls.current.get(slug);
    const person = crew.find((c) => c.slug === slug)!;
    if (!ball || inTheAir.current.has(slug)) return;
    const land = () => {
      inTheAir.current.delete(slug);
      setWet((now) => (now.includes(slug) ? now : [...now, slug]));
      setCall(`${person.name}. ${person.verdict}`);
      // Where they land, measured from the place they stood.
      const spot = ball.parentElement!.getBoundingClientRect();
      splash(spot.left + spot.width / 2 + scrollX, spot.top + spot.width * 1.36 + scrollY, true);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
    inTheAir.current.add(slug);
    const size = ball.offsetHeight;
    // A little crouch, up and over, and down into the water.
    const move = ball.animate(
      [
        { translate: "0 0", rotate: "0deg", scale: "1 1", easing: "ease-out" },
        {
          translate: "0 6%",
          rotate: "0deg",
          scale: "1.08 .9",
          offset: 0.14,
          easing: "cubic-bezier(.2,.7,.4,1)",
        },
        {
          translate: `0 ${-size * 0.62}px`,
          rotate: "180deg",
          scale: "1 1",
          offset: 0.5,
          easing: "cubic-bezier(.6,0,.9,.6)",
        },
        { translate: `0 ${size * 0.86}px`, rotate: "360deg", scale: "1 1" },
      ],
      { duration: 980, delay },
    );
    move.onfinish = land;
    move.oncancel = () => inTheAir.current.delete(slug);
  }

  function tap(slug: CrewSlug) {
    if (!wet.includes(slug)) return jump(slug);
    setWet(wet.filter((s) => s !== slug));
    setCall(crewPage.again.replace("{name}", crew.find((c) => c.slug === slug)!.name));
  }

  function all() {
    if (everybody) {
      setWet([]);
      setCall(crewPage.allAgain);
      return;
    }
    crew.filter((c) => !wet.includes(c.slug)).forEach((c, i) => jump(c.slug, i * 420));
  }

  return (
    <>
      <section className="px-gutter pt-[clamp(40px,4.4vw,84px)] pb-6.5">
        <h1 className="round text-[min(15.6vw,118px)] leading-[0.94] wide:text-huge">
          {crewPage.title}
        </h1>
        <p className="mt-5 max-w-[27em] text-lead">{crewPage.lead}</p>
        <button type="button" onClick={all} className="mt-6.5 btn">
          {everybody ? crewPage.out : crewPage.jump}
        </button>
      </section>
      <section data-wet="" aria-label="The crew at the edge of the pool" className="stage">
        <div aria-hidden="true" className="stage-edge" />
        <div className="divers">
          {crew.map((c) => {
            const swimming = wet.includes(c.slug);
            return (
              <div key={c.slug} data-in={swimming ? "" : undefined} className="diver">
                <span aria-hidden="true" className="score">
                  {c.score}
                </span>
                <button
                  ref={(el) => {
                    if (el) balls.current.set(c.slug, el);
                  }}
                  type="button"
                  onClick={() => tap(c.slug)}
                  aria-label={swimming ? `Get ${c.name} out` : `Make ${c.name} jump`}
                  className="ball"
                >
                  <Image
                    src={images[c.image].src}
                    alt=""
                    fill
                    sizes="(width < 901px) 20vw, 16vw"
                    className="object-cover"
                    style={{ objectPosition: images[c.image].focus }}
                  />
                </button>
                <span aria-hidden="true" className="diver-name">
                  {c.name}
                </span>
              </div>
            );
          })}
        </div>
        <div aria-hidden="true" className="stage-sea">
          <Sun light={0.55} />
        </div>
        <div aria-hidden="true" className="stage-front">
          <Wave className="top-0 fill-wade" />
        </div>
        <p role="status" className="stage-call round text-mid">
          {call}
        </p>
      </section>
    </>
  );
}
