"use client";

import { useState } from "react";
import { paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { resetTrial, setTrial, useTrial } from "./store";

const box =
  "mt-1 block min-h-12 w-full rounded-2xl border-3 border-ink px-4 font-normal placeholder:text-ink/70";

/** Lets a visiting owner see the site with their own name and colours. Demo only. */
export function Studio() {
  const trial = useTrial();
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  async function share() {
    const url = new URL("/", window.location.origin);
    if (trial.company.trim()) url.searchParams.set("company", trial.company.trim());
    if (trial.city.trim()) url.searchParams.set("city", trial.city.trim());
    url.searchParams.set("palette", trial.palette);
    try {
      await navigator.clipboard.writeText(url.href);
      setLink("Link copied");
    } catch {
      setLink(url.href);
    }
  }

  if (!open)
    return (
      <button
        type="button"
        data-demo-banner=""
        onClick={() => setOpen(true)}
        className="fixed right-2 bottom-3 z-40 rounded-full border-3 border-ink bg-white px-3.5 py-2 text-[16px] font-bold text-ink hover:bg-pale max-[380px]:px-2 max-[380px]:text-[15px] wide:right-4 wide:bottom-4 wide:px-4 wide:text-fine"
      >
        <span className="max-wide:hidden">Demo site. </span>Make it yours
      </button>
    );

  return (
    <section
      aria-label="Make it yours"
      data-demo-banner=""
      data-lenis-prevent=""
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed right-4 bottom-4 z-40 max-h-[calc(100dvh-32px)] w-[min(360px,calc(100vw-32px))] overflow-y-auto rounded-[28px] border-3 border-ink bg-white p-5 text-fine text-ink"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="round text-[27px] leading-[1.1]">See it as your company</h2>
        <button type="button" onClick={() => setOpen(false)} className="link py-1.5">
          Close
        </button>
      </div>
      <label className="mt-3 block font-bold">
        Company name
        <input
          autoFocus
          type="text"
          maxLength={36}
          value={trial.company}
          placeholder={site.name}
          onChange={(e) => setTrial({ company: e.target.value })}
          className={box}
        />
      </label>
      <label className="mt-3 block font-bold">
        City
        <input
          type="text"
          maxLength={28}
          value={trial.city}
          placeholder={site.contact.city}
          onChange={(e) => setTrial({ city: e.target.value })}
          className={box}
        />
      </label>
      <div role="group" aria-label="Colors" className="mt-4">
        <p className="font-bold">Colors</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {paletteIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={trial.palette === id}
              onClick={() => setTrial({ palette: id })}
              className="flex min-h-12 items-center gap-2.5 rounded-2xl border-3 border-ink px-2.5 text-left leading-tight aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span
                aria-hidden="true"
                className="flex shrink-0 overflow-hidden rounded-full border-2 border-white"
              >
                {(["shallow", "deep", "chair"] as const).map((k) => (
                  <span key={k} className="h-6 w-2" style={{ background: palettes[id][k] }} />
                ))}
              </span>
              {palettes[id].label}
            </button>
          ))}
        </div>
      </div>
      <a
        href={site.agency.url}
        target="_blank"
        rel="noopener"
        className="mt-5 btn flex w-full px-4 text-center shadow-none"
      >
        Ask {site.agency.short} to build yours
      </a>
      <div className="mt-2 flex justify-between gap-4">
        <button type="button" onClick={share} className="link py-2">
          Copy a link to this version
        </button>
        <button
          type="button"
          onClick={() => {
            resetTrial();
            setLink("");
          }}
          className="link py-2"
        >
          Start over
        </button>
      </div>
      <p role="status" className="break-all">
        {link}
      </p>
    </section>
  );
}
