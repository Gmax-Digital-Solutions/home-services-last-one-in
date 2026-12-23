import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";
import { Studio } from "@/components/demo/studio";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Ripples } from "@/components/water/ripples";
import "./globals.css";

/* To change a typeface, put its .woff2 file in src/fonts and point to it here. */
const display = localFont({
  src: "../fonts/BagelFatOne-Regular.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});
const body = localFont({
  src: "../fonts/Onest-Variable.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, pool care in ${site.contact.city}, ${site.contact.state}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: [images.threeJumpers.src] },
  // A made-up company must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

/* Runs before the first paint, so a visitor's own colors are there from the start. Demo only. */
const early = `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("${TRIAL_KEY}")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)document.documentElement.dataset.palette=p}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-demo={isDemo ? "" : undefined}
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        {isDemo && <script dangerouslySetInnerHTML={{ __html: early }} />}
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 rounded-full bg-ink px-6 py-3 font-bold text-white focus:translate-y-0"
        >
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Ripples />
        {isDemo && <Studio />}
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
