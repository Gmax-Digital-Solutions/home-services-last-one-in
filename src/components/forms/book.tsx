"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { bookVisit } from "@/app/actions";
import { phoneHref, site } from "@/config/site";
import { book } from "@/content/book";
import { looks } from "@/content/looks";
import { isName, isPhone, isStreet } from "@/lib/checks";
import { nextMornings, sayShort, sayWeekday } from "@/lib/dates";
import { planOf } from "@/lib/plan";
import { useToday } from "@/lib/use-today";
import { Fill } from "@/components/demo/company";
import { setPool, usePool } from "@/components/pool/store";
import { Picks } from "@/components/ui/picks";
import { Sun } from "@/components/water/sun";
import { Water, Wave } from "@/components/water/water";
import { Trap, trapped } from "./trap";

type Need = (typeof book.need.choices)[number]["slug"];
type Gate = (typeof book.gate.choices)[number]["slug"];
type Question = "need" | "look" | "day" | "gate" | "you";
const order: Question[] = ["need", "look", "day", "gate", "you"];

export function Book({ isDemo }: { isDemo: boolean }) {
  const today = useToday();
  const days = today ? nextMornings(today) : [];
  // How the pool looks, its size and the day they liked come along from the other pages.
  const { look, usual, shape } = usePool();
  const [chosenNeed, setNeed] = useState<Need | "">("");
  const [chosenDay, setDay] = useState("");
  const [gate, setGate] = useState<Gate | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [tried, setTried] = useState(false);
  const [refusal, setRefusal] = useState("");
  const [done, setDone] = useState(false);
  const [sending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  const need = chosenNeed || (look === "green" || look === "ask" ? "green" : "");
  const day = days.includes(chosenDay) ? chosenDay : "";
  const ok: Record<Question, boolean> = {
    need: !!need,
    look: !!look,
    day: !!day,
    gate: !!gate,
    you: isName(name) && isPhone(phone) && isStreet(street),
  };
  const problem = (q: Question) => (tried && !ok[q] ? book.problems[q] : "");
  const answered = order.filter((q) => ok[q]).length;
  const plan = planOf({ need, look, day, gate, usual, pool: shape });

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    result.current?.focus({ preventScroll: true });
  }, [done]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = trapped(e.currentTarget);
    setTried(true);
    setRefusal("");
    const first = order.find((q) => !ok[q]);
    if (first) {
      const box =
        first !== "you"
          ? "button"
          : `input[name="${!isName(name) ? "name" : !isPhone(phone) ? "phone" : "street"}"]`;
      form.current
        ?.querySelector(`[data-question="${first}"]`)
        ?.querySelector<HTMLElement>(box)
        ?.focus();
      return;
    }
    if (!need || !look || !gate) return;
    start(async () => {
      try {
        const answer = await bookVisit({
          need,
          look,
          day,
          gate,
          name,
          phone,
          street,
          usual,
          pool: shape,
          website,
        });
        if (answer.ok) {
          setTried(false);
          setDone(true);
        } else setRefusal(answer.message);
      } catch {
        setRefusal("We couldn’t send that. Check your connection and try again.");
      }
    });
  }

  if (done)
    return (
      <Water
        light={0.55}
        className="min-h-[620px] bg-linear-to-b from-shallow to-pool px-gutter py-[clamp(56px,6vw,112px)]"
      >
        <h1
          ref={result}
          tabIndex={-1}
          className="float relative round text-huge wrap-anywhere outline-none"
        >
          {book.done.title.replace("{day}", sayWeekday(day)).replace("{name}", name.trim())}
        </h1>
        <p className="relative mt-6.5 max-w-[24em] round text-mid">{plan}</p>
        <p className="relative mt-5 mb-7.5 max-w-[27em] text-lead">
          {book.done.text} {isDemo ? book.done.demo : book.done.live}
        </p>
        <button type="button" onClick={() => setDone(false)} className="relative ml-1.5 btn">
          {book.done.change}
        </button>
      </Water>
    );

  return (
    <div data-wet="" className="bg-white">
      <div className="px-gutter pt-[clamp(40px,4.4vw,84px)]">
        <h1 className="round text-huge">{book.title}</h1>
        <p className="mt-4.5 max-w-[27em] text-lead">{book.lead}</p>
      </div>
      <div className="grid items-start gap-x-[clamp(36px,5vw,96px)] gap-y-9 px-gutter pt-[clamp(30px,3vw,56px)] pb-gap wide:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <form ref={form} onSubmit={submit} noValidate className="min-w-0">
          <Ask name="need" title={book.need.title} problem={problem("need")}>
            {(id) => (
              <Picks labelledBy={id} items={book.need.choices} value={need} pick={setNeed} />
            )}
          </Ask>
          <Ask name="look" title={book.look.title} problem={problem("look")}>
            {(id) => (
              <Picks
                labelledBy={id}
                items={looks}
                value={look}
                pick={(slug) => setPool({ look: slug })}
              />
            )}
          </Ask>
          <Ask name="day" title={book.day.title} text={book.day.text} problem={problem("day")}>
            {(id) => (
              <Picks
                labelledBy={id}
                items={days.map((d) => ({ slug: d, name: sayShort(d) }))}
                value={day}
                pick={setDay}
                className="min-h-[54px]"
              />
            )}
          </Ask>
          <Ask name="gate" title={book.gate.title} text={book.gate.text} problem={problem("gate")}>
            {(id) => (
              <Picks labelledBy={id} items={book.gate.choices} value={gate} pick={setGate} />
            )}
          </Ask>
          <Ask
            name="you"
            title={book.you.title}
            text={book.you.text}
            problem={problem("you") || refusal}
          >
            {() => (
              <div className="grid max-w-[460px] gap-4 font-bold">
                <label>
                  {book.you.name}
                  <input
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={40}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={tried && !isName(name)}
                    className="field"
                  />
                </label>
                <label>
                  {book.you.phone}
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={tried && !isPhone(phone)}
                    className="field"
                  />
                </label>
                <label>
                  {book.you.street}
                  <input
                    name="street"
                    type="text"
                    autoComplete="street-address"
                    maxLength={120}
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    aria-invalid={tried && !isStreet(street)}
                    className="field"
                  />
                </label>
              </div>
            )}
          </Ask>
          <p className="round text-mid wrap-anywhere wide:hidden">{plan}</p>
          <div className="mt-7.5 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="submit" disabled={sending} className="btn">
              {sending ? "Jumping" : book.button}
            </button>
            <Link href="/privacy" className="nav-link">
              {book.privacy}
            </Link>
          </div>
          <p className="mt-4">
            Or call{" "}
            <a href={phoneHref} className="font-bold underline underline-offset-4">
              {site.contact.phone}
            </a>
          </p>
          <Trap />
        </form>

        <aside
          aria-label="Your visit so far"
          className="sticky top-0 max-wide:z-7 max-wide:order-first max-wide:-mx-2 max-wide:bg-white max-wide:py-2.5 wide:top-6"
        >
          <div
            aria-hidden="true"
            className="fill"
            style={{ "--up": answered / order.length } as React.CSSProperties}
          >
            <div className="level">
              <Wave className="fill-shallow" />
              <div className="level-water">
                <Sun light={0.6} />
              </div>
              <div className="buoy" />
              <div className="level-front" />
            </div>
            <p className="fill-marks">
              {[...order.keys()].reverse().map((n) => (
                <b key={n}>{n + 1}</b>
              ))}
            </p>
          </div>
          <p aria-live="polite" className="mt-5.5 min-h-[4.2em] round text-mid max-wide:hidden">
            {plan}
          </p>
        </aside>
      </div>
    </div>
  );
}

/** One question, with its problem underneath. */
function Ask({
  name,
  title,
  text,
  problem,
  children,
}: {
  name: Question;
  title: string;
  text?: string;
  problem: string;
  children: (titleId: string) => React.ReactNode;
}) {
  const id = useId();
  return (
    <section data-question={name} aria-labelledby={id} className="pb-[clamp(26px,2.6vw,44px)]">
      <h2 id={id} className="round text-[clamp(30px,2.8vw,50px)] leading-[1.04]">
        {title}
      </h2>
      {text && (
        <p className="mt-1.5">
          <Fill text={text} />
        </p>
      )}
      <div className="mt-3">{children(id)}</div>
      <p role="alert" className="mt-2.5 font-bold text-alarm empty:hidden">
        {problem}
      </p>
    </section>
  );
}
