"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookHref, phoneHref, site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { Menu } from "./menu";

export function Header() {
  const pathname = usePathname();
  const here = (href: string) => (pathname === href ? "page" : undefined);
  return (
    <header className="relative z-8 flex min-h-19.5 items-center justify-between gap-7 bg-white px-gutter py-3">
      <Link href="/" className="min-w-0 round text-[clamp(27px,2.5vw,38px)] leading-none">
        <Wordmark />
      </Link>
      <nav aria-label="Main" className="flex gap-[clamp(20px,2.6vw,48px)] max-nav:hidden">
        {site.nav.map((l) => (
          <Link key={l.href} href={l.href} aria-current={here(l.href)} className="nav-link">
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-7 max-nav:hidden">
        <a href={phoneHref} className="nav-link">
          {site.contact.phone}
        </a>
        <Link
          href={bookHref}
          aria-current={here("/book")}
          className="btn min-h-12.5 px-6.5 whitespace-nowrap shadow-none"
        >
          {site.booking.label}
        </Link>
      </div>
      <Menu />
    </header>
  );
}
