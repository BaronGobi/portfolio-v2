import type { Position, YearMonth } from "@/content/types";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** "2022-03" -> "Mar 2022". Uses a fixed table so server and browser agree. */
export function formatMonth(value: YearMonth): string {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** "Mar 2022 – Feb 2024", or "Apr 2024 – Present" for a current role. */
export function formatRange(start: YearMonth, end: YearMonth | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}

/**
 * Date range covering every position held at one company, newest first.
 * Back-to-back positions merge into one range; a break of more than a month
 * (leaving and rejoining) shows as separate ranges:
 * "Jul 2024 – Present · Mar 2022 – Feb 2024".
 */
export function positionsRange(positions: Position[]): string {
  const ranges: { start: YearMonth; end: YearMonth | null }[] = [];
  for (const { start, end } of positions) {
    const newer = ranges.at(-1);
    if (newer && end && monthsBetween(end, newer.start) <= 1) newer.start = start;
    else ranges.push({ start, end });
  }
  return ranges.map((range) => formatRange(range.start, range.end)).join(" · ");
}

function monthsBetween(from: YearMonth, to: YearMonth): number {
  const [fromYear, fromMonth] = from.split("-").map(Number);
  const [toYear, toMonth] = to.split("-").map(Number);
  return (toYear - fromYear) * 12 + (toMonth - fromMonth);
}

/** Format a number with thousands separators and fixed decimals. */
export function formatNumber(value: number, decimals = 0): string {
  const fixed = value.toFixed(decimals);
  const [whole, fraction] = fixed.split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${grouped}.${fraction}` : grouped;
}

/** Zero-padded index for numbered lists: 0 -> "01". */
export function padIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/** True for links that leave the site. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
