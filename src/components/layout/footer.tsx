import Link from "next/link";
import { isDemo } from "@/config/env";
import { bookHref, phoneHref, site } from "@/config/site";
import { Address, BigName, DemoNote } from "@/components/demo/company";
import { Webbing } from "./webbing";

export function Footer() {
  return (
    <footer className="bg-white">
      <Webbing />
      <div className="px-gutter pt-[clamp(40px,4vw,72px)] pb-24">
        <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-7">
          <p className="max-w-full min-w-0">
            <BigName />
          </p>
          <address className="leading-[1.6] not-italic">
            <a href={phoneHref} className="inline-block py-2 font-bold underline">
              {site.contact.phone}
            </a>
            <br />
            <Address />
            <br />
            {site.contact.license}
          </address>
        </div>
        <nav aria-label="Footer" className="mt-7.5 flex flex-wrap gap-x-8 gap-y-1">
          {[
            ...site.nav,
            { label: site.booking.label, href: bookHref },
            { label: "Privacy", href: "/privacy" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="mt-6.5 max-w-[54em] text-fine">
          {isDemo ? (
            <DemoNote />
          ) : (
            <>
              © {new Date().getFullYear()} {site.name}
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
