import { lettersOf } from "@/lib/words";
import { Sun } from "./sun";

/** A stretch of the page that's under water. */
export function Water({
  light,
  feet,
  day,
  under,
  className = "",
  children,
  ...rest
}: {
  /** How much sun gets down here, from 0 to 1. */
  light?: number;
  /** The depth tile in the corner. */
  feet?: number;
  day?: number;
  /** Deep enough for white words. */
  under?: boolean;
} & React.ComponentProps<"section">) {
  return (
    <section
      data-wet=""
      className={`relative ${under ? "under text-white" : ""} ${className}`}
      {...rest}
    >
      {light !== undefined && <Sun light={light} />}
      {feet !== undefined && <Tile n={feet} unit="FT" said={`${feet} feet deep`} />}
      {day !== undefined && <Tile n={day} unit="DAY" said={`Day ${day}`} />}
      {children}
    </section>
  );
}

function Tile({ n, unit, said }: { n: number; unit: string; said: string }) {
  return (
    <p className="depth">
      <span className="sr-only">{said}</span>
      <b aria-hidden="true">{n}</b>
      <span aria-hidden="true">{unit}</span>
    </p>
  );
}

const crests = "q75 -22 150 0t150 0".repeat(8);
/** The top of the water. Give it a color with a fill- class and a place with top-. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 2400 34"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`wave ${className}`}
    >
      <path d={`M0 17${crests}V34H0Z`} />
    </svg>
  );
}

/** A headline made of pool floats. Each letter bobs on its own, and goes under when touched. */
export function Floats({ lines }: { lines: readonly string[] }) {
  return (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true">
        {lettersOf(lines).map((words, l) => (
          <span key={l} className="block">
            {words.map((letters, w) => (
              <span key={w}>
                <span className="inline-block whitespace-nowrap">
                  {letters.map(({ char, n }) => (
                    <i key={n} style={{ "--n": n } as React.CSSProperties}>
                      {char}
                    </i>
                  ))}
                </span>{" "}
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
