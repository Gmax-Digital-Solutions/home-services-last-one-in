import { Fill } from "@/components/demo/company";
import { Water } from "@/components/water/water";

/** The start of a page: one big sentence and one small one, three feet down. */
export function Top({ title, lead }: { title: string; lead: string }) {
  return (
    <Water light={0.55} className="bg-linear-to-b from-shallow to-wade px-gutter py-gap-s">
      <h1 className="relative round text-huge">{title}</h1>
      <p className="relative mt-5.5 max-w-[27em] text-lead">
        <Fill text={lead} />
      </p>
    </Water>
  );
}
