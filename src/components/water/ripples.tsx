"use client";

import { useEffect } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Rings on the water. `x` and `y` are on the page, not the screen. */
export function splash(x: number, y: number, big = false) {
  if (calm()) return;
  for (const delay of big ? [0, 150, 320] : [0]) {
    const ring = document.createElement("span");
    ring.className = "ring";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    document.body.append(ring);
    const move = ring.animate(
      [
        { transform: "scale(.12)", opacity: big ? 0.95 : 0.6 },
        { transform: `scale(${big ? 2.1 : 1})`, opacity: 0 },
      ],
      { duration: big ? 1500 : 1200, delay, easing: "cubic-bezier(.15,.6,.4,1)" },
    );
    move.onfinish = move.oncancel = () => ring.remove();
  }
}

const under = new WeakSet<Element>();
/** Pushes one letter under, and it pops back up. */
function dunk(letter: Element | null) {
  if (!letter || under.has(letter) || calm()) return;
  under.add(letter);
  const move = letter.animate(
    [
      { translate: "0 0" },
      { translate: "0 .3em", offset: 0.28 },
      { translate: "0 -.1em", offset: 0.62 },
      { translate: "0 0" },
    ],
    { duration: 900, easing: "ease-out" },
  );
  move.onfinish = move.oncancel = () => under.delete(letter);
}

/**
 * Makes everything marked `data-wet` behave like water: move across it and small rings
 * follow, tap it and bigger ones spread. The page itself never has to know.
 */
export function Ripples() {
  useEffect(() => {
    let last = { x: 0, y: 0, at: 0 };
    const touch = (e: PointerEvent, big: boolean) => {
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest("[data-wet]")) splash(e.pageX, e.pageY, big);
      dunk(target?.closest(".float i") ?? null);
    };
    const stir = (e: PointerEvent) => {
      const { clientX: x, clientY: y, timeStamp: at } = e;
      if (e.pointerType === "touch" || at - last.at < 110) return;
      if (Math.hypot(x - last.x, y - last.y) < 46) return;
      last = { x, y, at };
      touch(e, false);
    };
    const poke = (e: PointerEvent) => touch(e, true);
    document.addEventListener("pointermove", stir, { passive: true });
    document.addEventListener("pointerdown", poke, { passive: true });
    return () => {
      document.removeEventListener("pointermove", stir);
      document.removeEventListener("pointerdown", poke);
    };
  }, []);
  return null;
}
