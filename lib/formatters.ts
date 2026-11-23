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

const persianPartsFormatter = new Intl.DateTimeFormat("en-US", {
  calendar: "persian", numberingSystem: "latn", timeZone: "UTC",
  year: "numeric", month: "numeric", day: "numeric",
});
const tehranPartsFormatter = new Intl.DateTimeFormat("en-US", {
  calendar: "persian", numberingSystem: "latn", timeZone: "Asia/Tehran",
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
});
function parts(formatter: Intl.DateTimeFormat, date: Date) {
  return Object.fromEntries(formatter.formatToParts(date).map(part => [part.type, part.value]));
}
export function persianDayParts(day: number): [number, number, number] {
  const p = parts(persianPartsFormatter, new Date(day * 86400000));
  return [+p.year, +p.month, +p.day];
}
export function tehranToday(now = new Date()): [number, number, number] {
  const p = parts(tehranPartsFormatter, now);
  return [+p.year, +p.month, +p.day];
}
export function backupFilename(now = new Date()): string {
  const p = parts(tehranPartsFormatter, now);
  return `cash-ziad-backup_${p.year}-${p.month}-${p.day}_${p.hour}-${p.minute}-${p.second}.json`;
}
const month = new Intl.DateTimeFormat("fa-IR", { calendar: "persian", timeZone: "UTC", month: "long" });
const yearFormatter = new Intl.NumberFormat("fa-IR", { useGrouping: false });
const monthStarts = new Map<string, number>();
export function formatPersianDate(date: readonly number[]): string {
  if (date.length !== 3 || !date.every(Number.isInteger) || date[0] < 1200 || date[0] > 1630 || date[1] < 1 || date[1] > 12 || date[2] < 1 || date[2] > 31) throw Error("Invalid Persian date");
  // Find a Gregorian day in this Persian month without parsing locale strings.
  const key = `${date[0]}-${date[1]}`;
  let day = monthStarts.get(key) ?? Math.floor(Date.UTC(date[0] + 621, 2, 15) / 86400000);
  while (!monthStarts.has(key)) {
    const p = persianDayParts(day);
    if (p[0] === date[0] && p[1] === date[1]) { monthStarts.set(key, day); break; }
    day++;
  }
  if (persianDayParts(day + date[2] - 1)[1] !== date[1]) throw Error("Invalid Persian date");
  return `${formatNumber(date[2])} ${month.format(new Date(day * 86400000))} ${yearFormatter.format(date[0])}`;
}

export function formatInteger(value: number): string { return yearFormatter.format(value); }

export function formatPersianMonth(date: readonly number[]): string {
  return formatPersianDate([date[0], date[1], 1]).split(" ").slice(1).join(" ");
}
