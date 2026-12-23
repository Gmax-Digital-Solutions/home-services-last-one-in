import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { privacy } from "@/content/privacy";
import { Fill } from "@/components/demo/company";
import { Top } from "@/components/ui/top";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site asks for, who sees it, and how to have it deleted.",
};

export default function PrivacyPage() {
  return (
    <>
      <Top title={privacy.title} lead={privacy.lead} />
      <div className="px-gutter py-gap-s">
        <div className="grid gap-x-[clamp(32px,5vw,96px)] gap-y-9 wide:grid-cols-2">
          {privacy.items.map(([title, text]) => (
            <section key={title}>
              <h2 className="round text-mid">{title}</h2>
              <p className="mt-2.5 max-w-[32em]">
                <Fill text={text} />
              </p>
            </section>
          ))}
        </div>
        {isDemo && (
          <p className="mt-11 max-w-[46em]">
            <strong>{privacy.sample.bold}</strong> {privacy.sample.text}
          </p>
        )}
      </div>
    </>
  );
}
