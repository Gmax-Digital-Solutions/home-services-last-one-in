"use client";

import { useState } from "react";
import { weekly } from "@/content/weekly";
import { monthOf } from "@/lib/dates";
import { useToday } from "@/lib/use-today";
import { Question } from "@/components/ui/question";
import { Slider } from "@/components/ui/slider";

const { title, months, same } = weekly.year;
const JULY = 6;

/** What gets into a pool, month by month. It starts on this month. */
export function Months() {
  const today = useToday();
  const [chosen, setChosen] = useState<number | null>(null);
  const at = chosen ?? (today ? monthOf(today) : JULY);
  const [month, thing, note] = months[at];
  return (
    <Question first image="leaves" title={title} answer={thing}>
      <p className="round text-mid">{month}</p>
      <p className="mt-1.5 min-h-[4.5em]">{note}</p>
      <div className="mt-3.5">
        <Slider value={at} most={11} label="Month" said={month} onSlide={setChosen} />
      </div>
      <div aria-hidden="true" className="flex justify-between font-bold">
        <span>{months[0][0]}</span>
        <span>{months[11][0]}</span>
      </div>
      <p className="mt-4 font-bold">{same}</p>
    </Question>
  );
}
