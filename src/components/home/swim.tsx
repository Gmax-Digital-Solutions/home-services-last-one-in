"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { home } from "@/content/home";
import { looks, type Look } from "@/content/looks";
import { add, sayWeekday } from "@/lib/dates";
import { useToday } from "@/lib/use-today";
import { waterOn } from "@/lib/water";
import { setPool, usePool } from "@/components/pool/store";
import { Picks } from "@/components/ui/picks";
import { Question } from "@/components/ui/question";
import { Slider } from "@/components/ui/slider";
import { Sun } from "@/components/water/sun";

/** "Can we swim yet?" Pick how the pool looks, then slide through the days until it's clear. */
export function Swim() {
  const today = useToday();
  const look: Look = usePool().look || "green";
  const [chosen, setDay] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { day, last, verdict, note, murk, scum, light } = waterOn(look, chosen);
  const run = playing && day < last;

  useEffect(() => {
    if (!run) return;
    const next = setTimeout(() => setDay(day + 1), 1300);
    return () => clearTimeout(next);
  }, [run, day]);

  const when = !last
    ? "Yes, today"
    : day === 0
      ? "Today"
      : day === 1
        ? "Tomorrow"
        : today
          ? sayWeekday(add(today, day))
          : `Day ${day}`;

  return (
    <Question
      id="swim"
      image="poolFloor"
      title={home.swim.title}
      answer={verdict}
      water={
        <div aria-hidden="true">
          <div
            className="absolute inset-0 transition-[background-color] duration-500 ease-out"
            style={{ backgroundColor: murk }}
          />
          <div className="scum" style={{ opacity: scum }} />
          <Sun light={light} />
        </div>
      }
    >
      <h3 className="text-[21px] font-bold">{home.swim.question}</h3>
      <Picks
        label="What your pool looks like"
        items={looks}
        value={look}
        pick={(slug) => {
          setPool({ look: slug });
          setDay(0);
          setPlaying(false);
        }}
        className="mt-3.5"
      />
      {last > 0 && (
        <div className="mt-5.5">
          <Slider
            value={day}
            most={last}
            label="Days since we started"
            said={when}
            onSlide={(d) => {
              setPlaying(false);
              setDay(d);
            }}
          />
        </div>
      )}
      <p className="mt-3.5 round text-mid">{when}</p>
      <p className="mt-1.5 min-h-[3em]">{note}</p>
      <div className="mt-4.5 flex flex-wrap items-center gap-x-6.5 gap-y-3.5">
        {last > 0 && (
          <button
            type="button"
            onClick={() => {
              if (!run && day === last) setDay(0);
              setPlaying(!run);
            }}
            className="pick"
          >
            {run ? "Stop" : day === last ? "Watch it again" : "Watch it clear"}
          </button>
        )}
        <Link href="/green-pools" className="link">
          {home.swim.link}
        </Link>
      </div>
    </Question>
  );
}
