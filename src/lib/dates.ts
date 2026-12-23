/** Dates are handled as plain YYYY-MM-DD strings, so time zones never shift a booking by a day. */
export function sydneyToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Australia/Sydney",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function nightsBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

/** "Thu 24 Dec", or "24 Dec" without the weekday */
export function shortDate(date: string, weekday = true): string {
  return new Date(`${date}T00:00:00Z`)
    .toLocaleDateString("en-AU", { weekday: weekday ? "short" : undefined, day: "numeric", month: "short", timeZone: "UTC" })
    .replace(",", "");
}
