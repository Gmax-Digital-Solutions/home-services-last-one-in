import Link from "next/link";
import { Water } from "@/components/water/water";

export default function NotFound() {
  return (
    <Water
      light={0.55}
      className="min-h-[70vh] bg-linear-to-b from-shallow to-pool px-gutter py-gap-s"
    >
      <h1 className="relative round text-huge">Wrong pool.</h1>
      <p className="relative mt-5.5 mb-7.5 max-w-[24em] text-lead">
        Nobody here ordered a page. The link may be old, or a letter off.
      </p>
      <Link href="/" className="relative ml-1.5 btn">
        Back to the deck
      </Link>
    </Water>
  );
}
