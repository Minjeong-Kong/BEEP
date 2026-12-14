// Local calendar dates as 'YYYY-MM-DD' strings. UTC is only used to count days between two dates.
export type Ymd = { y: number; m: number; d: number }; // m is 0-11

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const toKey = (y: number, m: number, d: number) => `${y}-${pad2(m + 1)}-${pad2(d)}`;
export const monthDay = (m: number, d: number) => `${pad2(m + 1)}-${pad2(d)}`;

export function localToday(now = new Date()): Ymd {
  return { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() };
}

export function parseKey(key: string): Ymd {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) throw new Error('Invalid date');
  const y = Number(match[1]), m = Number(match[2]) - 1, d = Number(match[3]);
  const check = new Date(Date.UTC(y, m, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m || check.getUTCDate() !== d) throw new Error('Invalid date');
  return { y, m, d };
}

export function daysInMonth(y: number, m: number) {
  return new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
}

export function existsInYear(y: number, m: number, d: number) {
  return d <= daysInMonth(y, m);
}

export function daysBetween(from: string, to: string) {
  const a = parseKey(from), b = parseKey(to);
  return Math.round((Date.UTC(b.y, b.m, b.d) - Date.UTC(a.y, a.m, a.d)) / 86400000);
}

export function weekday(y: number, m: number, d: number) {
  return new Date(Date.UTC(y, m, d)).getUTCDay();
}
