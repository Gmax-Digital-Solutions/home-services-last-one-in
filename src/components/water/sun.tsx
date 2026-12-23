"use client";

import { useEffect, useRef } from "react";

/** Moving light on the pool floor. `light` is how strong: less of it, the deeper you are. */
export function Sun({ light = 0.5 }: { light?: number }) {
  const box = useRef<HTMLDivElement>(null);
  // Off screen it stops, so a long page costs no more than a short one.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      el.toggleAttribute("data-away", !entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={box}
      aria-hidden="true"
      className="sun"
      style={{ "--light": light } as React.CSSProperties}
    >
      <i />
      <i />
    </div>
  );
}
