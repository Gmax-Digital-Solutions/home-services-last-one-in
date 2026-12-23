import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one pool company to the next.
 * The wording of each page is in src/content, prices are in src/content/prices.ts,
 * photos in src/config/images.ts and colors in src/config/palettes.ts.
 */
export const site = {
  /** The logo is the name in text. */
  name: "Last One In",
  description: "Weekly pool care in Sarasota, Florida. Same day, same person, same price in July.",
  palette: "lawnChair" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(941) 555-0118",
    street: "[Office address]",
    city: "Sarasota",
    state: "Florida",
    license: "Pool contractor license [number]",
  },

  /** The booking page. */
  booking: {
    label: "Get in",
    /** Already use Skimmer, Jobber or similar? Paste the link and every button goes there. */
    url: "",
    /** When the first visit happens. */
    window: "between nine and noon",
    /** Days with first visits. 1 is Monday, 5 is Friday. */
    weekdays: [1, 2, 3, 4, 5],
    /** Dates with no visits, every year, as month and day. */
    holidays: ["01-01", "07-04", "12-24", "12-25"],
    /** How many mornings people can pick from. */
    choices: 5,
    timeZone: "America/New_York",
  },

  /** Shown across the top of the page. */
  nav: [
    { label: "Every week", href: "/every-week" },
    { label: "Green pools", href: "/green-pools" },
    { label: "Who’s coming", href: "/whos-coming" },
    { label: "Prices", href: "/prices" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

export const bookHref = site.booking.url || "/book";
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
