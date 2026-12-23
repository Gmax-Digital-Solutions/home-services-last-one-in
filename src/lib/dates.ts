import { site } from "@/config/site";

/**
 * Days are kept as text, like "2027-03-27", and counted at midday UTC. That way a clock
 * change or a visitor in another time zone can never move a visit by a day.
 */
export type Day = string;

const at = (day: Day) => new Date(`${day}T12:00:00Z`);
const text = (date: Date): Day => date.toISOString().slice(0, 10);
const format = (options: Intl.DateTimeFormatOptions) => (day: Day) =>
  at(day).toLocaleDateString("en-US", { timeZone: "UTC", ...options });

export const add = (day: Day, days: number): Day => text(new Date(+at(day) + days * 864e5));
/** 0 is Sunday, 6 is Saturday. */
export const weekday = (day: Day) => at(day).getUTCDay();
export const monthOf = (day: Day) => at(day).getUTCMonth();

/** "Thursday" */
export const sayWeekday = format({ weekday: "long" });
/** "Thu, Dec 24" */
export const sayShort = format({ weekday: "short", month: "short", day: "numeric" });
/** "Thursday, December 24" */
export const sayLong = format({ weekday: "long", month: "long", day: "numeric" });

/** Today's date where the pools are, not where the visitor or the server is. */
export const todayIn = (now = new Date()): Day =>
  new Intl.DateTimeFormat("en-CA", { timeZone: site.booking.timeZone }).format(now);

/** The next mornings somebody can come and look, starting tomorrow. */
export function nextMornings(today: Day): Day[] {
  const { holidays, choices, weekdays } = site.booking;
  const days: Day[] = [];
  for (let day = add(today, 1); days.length < choices; day = add(day, 1))
    if (weekdays.includes(weekday(day)) && !holidays.includes(day.slice(5))) days.push(day);
  return days;
}
