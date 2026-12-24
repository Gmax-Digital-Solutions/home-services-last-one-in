"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images } from "@/config/images";

gsap.registerPlugin(ScrollTrigger);

/** A window onto the pool floor. As it scrolls into place, yesterday's water turns into today's. */
export function Port({ from, to }: { from: string; to: string }) {
  const murk = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (from === to) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        murk.current,
        { backgroundColor: from },
        {
          backgroundColor: to,
          ease: "none",
          scrollTrigger: {
            trigger: murk.current,
            start: "top 88%",
            end: "center 50%",
            scrub: 0.4,
          },
        },
      );
    });
    return () => media.revert();
  }, [from, to]);
  return (
    <div className="port">
      <Image
        src={images.poolFloor.src}
        alt=""
        width={2200}
        height={1467}
        loading={from === to ? "eager" : undefined}
        sizes="(width < 901px) 220vw, 88vw"
      />
      <div ref={murk} style={{ backgroundColor: to }} />
    </div>
  );
}
