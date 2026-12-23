/** The woven straps of an old folding lawn chair. */
export function Webbing() {
  const chair = "var(--c-chair)";
  return (
    <svg aria-hidden="true" className="block h-[92px] w-full">
      <defs>
        <pattern id="webbing" width="92" height="92" patternUnits="userSpaceOnUse">
          <path d="M0 0h92v92H0z" style={{ fill: `color-mix(in srgb, ${chair}, #000 28%)` }} />
          <path d="M3 0h40v46H3zM49 46h40v46H49z" className="strap" />
          <path d="M46 3h46v40H46zM0 49h46v40H0z" fill="#fff" />
          <g strokeWidth="2.5" fill="none">
            <path d="M10 0v46M36 0v46M56 46v46M82 46v46" style={{ stroke: chair }} />
            <path
              d="M46 10h46M46 36h46M0 56h46M0 82h46"
              style={{ stroke: `color-mix(in srgb, ${chair}, #fff 80%)` }}
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="92" fill="url(#webbing)" />
    </svg>
  );
}
