"use client";

import { site } from "@/config/site";
import { capital } from "@/lib/words";
import { useTrial } from "./store";

/** The company's name and city. In the demo, a visitor can swap in their own. */
export function useNames() {
  const trial = useTrial();
  return {
    company: trial.company.trim() || site.name,
    city: trial.city.trim() || site.contact.city,
    renamed: !!trial.company.trim(),
  };
}

/** A sentence from src/content with {company}, {city}, {phone} and {Window} filled in. */
export function Fill({ text }: { text: string }) {
  const { company, city } = useNames();
  return text
    .replaceAll("{company}", company)
    .replaceAll("{city}", city)
    .replaceAll("{phone}", site.contact.phone)
    .replaceAll("{Window}", capital(site.booking.window));
}

/** The logo: the name in the round letters. */
export function Wordmark() {
  return useNames().company;
}

/** The name as big as the footer allows. Long names get smaller, then wrap. */
export function BigName() {
  const { company } = useNames();
  const scale = Math.max(0.45, Math.min(1, 13 / company.length));
  return (
    <span
      className="block round text-[calc(clamp(48px,7vw,132px)*var(--scale))] leading-[0.95]"
      style={{ "--scale": scale } as React.CSSProperties}
    >
      {company}
    </span>
  );
}

export function Address() {
  const { city } = useNames();
  return `${site.contact.street}, ${city}, ${site.contact.state}`;
}

export function DemoNote() {
  const { company, renamed } = useNames();
  const samples =
    "Prices and timings are samples, and the people, pools and animals are stock photos.";
  return renamed
    ? `Demo site by ${site.agency.name}, previewed as ${company}. ${samples}`
    : `Concept site by ${site.agency.name}. ${site.name} is a made-up company. ${samples}`;
}
