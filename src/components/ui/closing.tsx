import Link from "next/link";
import type { ImageKey } from "@/config/images";
import { bookHref, phoneHref, site } from "@/config/site";
import { Photo } from "./photo";

/** Up for air. The last thing before the footer: somebody already in the water, and one button. */
export function Closing({
  image,
  title,
  text,
  tall,
}: {
  image: ImageKey;
  title: string;
  text: string;
  /** For an upright photo. */
  tall?: boolean;
}) {
  return (
    <section className="grid bg-white wide:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="self-center px-gutter py-[clamp(56px,6vw,120px)]">
        <h2 className="rise round text-big">{title}</h2>
        <p className="mt-5 mb-7.5 max-w-[22em] text-lead">{text}</p>
        <div className="flex flex-wrap items-center gap-x-7.5 gap-y-4.5">
          <Link href={bookHref} className="btn">
            Pick a day
          </Link>
          <a href={phoneHref} className="nav-link">
            Or call {site.contact.phone}
          </a>
        </div>
      </div>
      <Photo
        image={image}
        sizes="(width < 901px) 100vw, 60vw"
        className={`h-[92vw] wide:h-auto ${tall ? "wide:min-h-[72vw]" : "wide:min-h-[clamp(380px,48vw,860px)]"}`}
      />
    </section>
  );
}
