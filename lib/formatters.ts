/** Shared Persian formatting, usable in server and client components. */
const numberFormatter = new Intl.NumberFormat("fa-IR");

const dateDefaults: Intl.DateTimeFormatOptions = {
  calendar: "persian",
  numberingSystem: "arabext",
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "long",
  day: "numeric",
};
const dateFormatter = new Intl.DateTimeFormat("fa-IR", dateDefaults);

export function formatNumber(value: number | bigint): string {
  return numberFormatter.format(value);
}

/** Accept a Date or epoch milliseconds; date-only strings must be parsed explicitly. */
export function formatDate(value: Date | number): string {
  return dateFormatter.format(value);
}
