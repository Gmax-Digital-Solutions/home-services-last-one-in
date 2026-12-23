"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { bookHref, phoneHref, site } from "@/config/site";
import { useSwap } from "@/components/motion/use-swap";
import { Sun } from "@/components/water/sun";

/** The full-screen menu on phones and tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const links = useSwap<HTMLElement>(open);
  const close = () => dialog.current?.close();

  return (
    <div className="nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="pick min-h-12"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu under m-0 h-dvh w-screen overflow-y-auto bg-deep text-white"
      >
        <Sun light={0.22} />
        <div className="relative flex min-h-full flex-col px-gutter pt-3.5 pb-10">
          <button type="button" onClick={close} className="pick min-h-12 self-end">
            Close
          </button>
          <nav
            ref={links}
            aria-label="Menu"
            className="flex flex-1 flex-col items-start justify-center gap-1.5 py-6"
          >
            {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="py-2 round text-[clamp(38px,11.8vw,48px)] leading-[1.1]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pl-1.5">
            <Link href={bookHref} onClick={close} className="btn">
              {site.booking.label}
            </Link>
            <a href={phoneHref} className="nav-link">
              Or call {site.contact.phone}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
