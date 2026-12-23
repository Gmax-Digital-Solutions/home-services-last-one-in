/** A swimming lane with a life ring in it. The input on top is real, see `.swim` in water.css. */
export function Slider({
  value,
  most,
  label,
  said,
  onSlide,
}: {
  value: number;
  most: number;
  label: string;
  /** What a screen reader says for this spot. */
  said: string;
  onSlide: (value: number) => void;
}) {
  return (
    <div className="swim" style={{ "--at": most ? value / most : 0 } as React.CSSProperties}>
      <input
        type="range"
        min={0}
        max={most}
        step={1}
        value={value}
        onChange={(e) => onSlide(Number(e.target.value))}
        aria-label={label}
        aria-valuetext={said}
      />
      <div className="lane" aria-hidden="true">
        <i />
      </div>
      <div className="buoy" aria-hidden="true" />
    </div>
  );
}
