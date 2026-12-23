/** A row of choices where one is on. */
export function Picks<T extends string>({
  label,
  labelledBy,
  items,
  value,
  pick,
  className = "",
}: {
  label?: string;
  labelledBy?: string;
  items: readonly { slug: T; name: string }[];
  value: string;
  pick: (slug: T) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      aria-labelledby={labelledBy}
      className={`flex flex-wrap gap-2.5 ${className}`}
    >
      {items.map((item) => (
        <button
          key={item.slug}
          type="button"
          aria-pressed={item.slug === value}
          onClick={() => pick(item.slug)}
          className="pick"
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}
