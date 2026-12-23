import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { site } from "@/config/site";
import { book } from "@/content/book";
import { crew, usualDay, week, whoOn } from "@/content/crew";
import { green } from "@/content/green";
import { home } from "@/content/home";
import { looks } from "@/content/looks";
import { jobs, prices, usualPool } from "@/content/prices";
import { weekly } from "@/content/weekly";
import { readPool } from "@/components/pool/store";
import { readTrial } from "@/components/demo/store";
import { add, nextMornings, sayLong, sayShort, todayIn, weekday } from "@/lib/dates";
import { bookSchema } from "@/lib/forms";
import { planOf } from "@/lib/plan";
import { describe as describePool, monthly, whyOf } from "@/lib/price";
import { waterOn } from "@/lib/water";
import { lettersOf } from "@/lib/words";

const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("colors", () => {
  type Color = Exclude<keyof Palette, "label"> | "white";
  const pairs: [Color, Color][] = [
    ["ink", "white"],
    ["ink", "pale"],
    ["ink", "shallow"],
    ["ink", "wade"],
    ["ink", "pool"],
    ["white", "deep"],
    ["white", "dusk"],
    ["white", "bottom"],
    ["white", "chair"],
  ];
  for (const p of Object.values(palettes)) {
    const hex = (k: Color) => (k === "white" ? "#FFFFFF" : p[k]);
    it.each(pairs)(`${p.label}: %s on %s is readable`, (a, b) =>
      expect(contrast(hex(a), hex(b))).toBeGreaterThanOrEqual(4.5),
    );
    it(`${p.label} gets darker as it gets deeper`, () => {
      const depths = [p.shallow, p.wade, p.pool, p.deep, p.dusk, p.bottom].map(light);
      expect(depths).toEqual(depths.toSorted((a, b) => b - a));
    });
  }
});

describe("photos", () => {
  it.each(Object.values(images))("$src exists", ({ src }) =>
    expect(existsSync(`public${src}`)).toBe(true),
  );
  it("has none left over", () =>
    expect(readdirSync("public/images").toSorted()).toEqual(
      Object.values(images)
        .map((i) => i.src.replace("/images/", ""))
        .toSorted(),
    ));
});

describe("the water", () => {
  it("starts dirty and ends with everybody in", () => {
    expect(waterOn("green", 0)).toMatchObject({ verdict: "Absolutely not.", last: 5 });
    expect(waterOn("green", 2).verdict).toBe("Not yet.");
    expect(waterOn("green", 4).verdict).toBe("So close.");
    expect(waterOn("green", 5)).toMatchObject({ verdict: "Everybody in.", scum: 0 });
    expect(waterOn("cloudy", 0).verdict).toBe("Not quite.");
    expect(waterOn("clear", 0).verdict).toBe("Get in, then.");
  });
  it.each(looks)("$name clears a little every day", ({ slug, notes }) => {
    const murk = notes.map((_, d) => Number(waterOn(slug, d).murk.match(/([\d.]+)\)$/)![1]));
    expect(murk).toEqual(murk.toSorted((a, b) => b - a));
    expect(murk.at(-1)).toBe(0);
  });
  it("never runs past the last day", () => expect(waterOn("cloudy", 9).day).toBe(2));
  it.each(looks.filter((l) => l.slug !== "clear"))(
    "$name isn’t for swimming until the chlorine is back to normal",
    ({ notes }) => expect(notes.at(-1)).toContain("chlorine’s back to normal"),
  );
  it("agrees with Green pools about how long it takes", () => {
    expect(looks.find((l) => l.slug === "green")!.notes).toHaveLength(green.days.length + 1);
    expect(green.done.text).toContain("chlorine’s back to normal");
  });
});

describe("prices", () => {
  it("add up", () => {
    expect(monthly()).toBe(165);
    expect(monthly({ size: "little", trees: "none", screen: true })).toBe(135);
    expect(monthly({ size: "big", trees: "oak", screen: false })).toBe(220);
  });
  it("say why", () => {
    expect(whyOf(usualPool)).toBe(prices.why.usual);
    expect(whyOf({ ...usualPool, trees: "oak" })).toContain("$20 more");
    expect(whyOf({ ...usualPool, screen: true })).toContain("$10 off");
    expect(whyOf({ ...usualPool, trees: "oak", screen: true })).toBe(prices.why.oakAndScreen);
  });
  it("are the same on every page", () => {
    expect(green.prices[0].title).toContain(`$${jobs.green}`);
    expect(prices.others.list[0]).toMatchObject({ price: `$${jobs.green}` });
    expect(prices.others.list[0].text).toContain(`$${jobs.dark}`);
  });
  it("describe the pool", () =>
    expect(describePool(usualPool)).toBe("regular, trees: a few, open to the sky"));
});

describe("the crew", () => {
  it("each work the days their page says", () => {
    for (const { day, who } of week)
      expect(crew.find((c) => c.slug === who)!.when).toContain(`${day}s`);
  });
  it("turn up on the day in the headline", () => {
    expect(home.visit.title).toContain(usualDay);
    expect(weekly.text.phone.from).toContain(whoOn(usualDay)!.name);
  });
  it("cover every day with first visits", () =>
    expect(week).toHaveLength(site.booking.weekdays.length));
});

describe("dates", () => {
  it("skip weekends and holidays", () => {
    expect(nextMornings("2026-12-23")).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-04",
    ]);
  });
  it("start tomorrow", () => expect(nextMornings("2027-01-05")[0]).toBe("2027-01-06"));
  it("use Florida’s date, wherever the visitor is", () =>
    expect(todayIn(new Date("2027-03-02T03:30:00Z"))).toBe("2027-03-01"));
  it("survive the clocks changing", () => {
    expect(add("2027-03-13", 1)).toBe("2027-03-14");
    expect(weekday("2027-03-14")).toBe(0);
  });
  it("read well", () => {
    expect(sayShort("2026-12-28")).toBe("Mon, Dec 28");
    expect(sayLong("2026-12-28")).toBe("Monday, December 28");
  });
});

describe("the months", () => {
  it("are all there, in order", () =>
    expect(weekly.year.months.map((m) => m[0])).toEqual(
      Array.from({ length: 12 }, (_, i) =>
        new Date(Date.UTC(2027, i, 15)).toLocaleDateString("en-US", {
          month: "long",
          timeZone: "UTC",
        }),
      ),
    ));
});

describe("the headline", () => {
  it("counts its letters in order, without the spaces", () => {
    const letters = lettersOf(home.title).flat(2);
    expect(letters.map((l) => l.n)).toEqual(letters.map((_, i) => i));
    expect(letters.map((l) => l.char).join("")).toBe(home.title.join("").replaceAll(" ", ""));
  });
});

describe("what a visitor told us", () => {
  it("starts empty", () => expect(readPool({})).toEqual({ look: "", usual: "", shape: null }));
  it("ignores anything odd in storage", () => {
    expect(
      readPool({ look: "purple", usual: "Sunday", shape: { size: "ocean", trees: "few" } }),
    ).toEqual({ look: "", usual: "", shape: null });
    expect(readPool({ look: "ask", shape: { size: "big", trees: "oak", screen: "yes" } })).toEqual({
      look: "ask",
      usual: "",
      shape: { size: "big", trees: "oak", screen: false },
    });
  });
  it("keeps odd things out of the Make it yours panel", () =>
    expect(readTrial({ company: "  Blue   Heron", city: 7, palette: "mud" })).toEqual({
      company: "Blue Heron",
      city: "",
      palette: site.palette,
    }));
});

describe("the plan", () => {
  const blank = { day: "", look: "" as const, need: "", gate: "", usual: "", pool: null };
  it("starts with what we know", () => expect(planOf(blank)).toBe("A morning, soon."));
  it("fills in as people answer", () =>
    expect(planOf({ ...blank, day: "2026-12-29", look: "ask", need: "green", gate: "code" })).toBe(
      "Tuesday, December 29, between nine and noon. We won’t ask. Then about nine days. We’ll call for the code.",
    ));
  it("remembers the person and the price", () => {
    const weeklyPlan = { ...blank, need: "week" };
    expect(planOf(weeklyPlan)).toBe("A morning, soon. Then every week.");
    expect(planOf({ ...weeklyPlan, usual: "Friday" })).toContain("Then Marlon, every Friday.");
    expect(planOf({ ...weeklyPlan, pool: usualPool })).toContain(
      "Then every week, for $165 a month.",
    );
    expect(planOf({ ...weeklyPlan, usual: "Friday", pool: usualPool })).toContain(
      "Then Marlon, every Friday, for $165 a month.",
    );
  });
});

describe("booking", () => {
  const good = {
    need: "week",
    look: "cloudy",
    day: nextMornings(todayIn())[0],
    gate: "code",
    name: "Rosa",
    phone: "(941) 555-0123",
    street: "12 Palm Avenue",
    usual: "",
    pool: null,
  };
  const ok = (change = {}) => bookSchema.safeParse({ ...good, ...change }).success;

  it.each(["(941) 555-0123", "+1 941 555 0123", "9415550123"])("accepts %s", (phone) =>
    expect(ok({ phone })).toBe(true),
  );
  it("takes the pool and the day along", () =>
    expect(ok({ usual: "Friday", pool: { size: "big", trees: "oak", screen: true } })).toBe(true));
  it.each([
    ["nothing needed", { need: "" }],
    ["no look", { look: "" }],
    ["no morning", { day: "" }],
    ["a Sunday", { day: "2027-01-10" }],
    ["a morning years away", { day: "2030-01-07" }],
    ["no way in", { gate: "" }],
    ["no name", { name: " " }],
    ["a very long name", { name: "a".repeat(41) }],
    ["a short number", { phone: "555-0123" }],
    ["no street", { street: "12" }],
    ["a day nobody works", { usual: "Sunday" }],
    ["a pool we don’t draw", { pool: { size: "ocean", trees: "few", screen: false } }],
  ])("refuses %s", (_, change) => expect(ok(change)).toBe(false));
  it("never asks for the gate code", () => {
    expect(Object.keys(bookSchema.shape)).not.toContain("code");
    expect(book.gate.text).toContain("don’t type it here");
  });
});
