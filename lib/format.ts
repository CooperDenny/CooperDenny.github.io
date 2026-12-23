/** "Jul 2023 – Oct 2023" — the one place date ranges are formatted. */
export const dateRange = (start: string, end: string) => `${start} – ${end}`;

/** ["a", "b", "c"] → "a, b, and c" (English list with Oxford comma). */
export const listSentence = (items: string[]) =>
  new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(items);

/** ["R", "SQL"] → "R, SQL": the plain tools line under jobs, projects and skill groups. */
export const commaList = (items: string[]) => items.join(', ');

/** 1 → "1st", 12 → "12th", 22 → "22nd". */
export function ordinal(n: number): string {
  const suffix = { one: 'st', two: 'nd', few: 'rd', other: 'th' } as Record<string, string>;
  return `${n}${suffix[new Intl.PluralRules('en', { type: 'ordinal' }).select(n)]}`;
}

/** "used by **50,000+ people**" → plain and strong parts, in order. */
export const splitEmphasis = (text: string) =>
  text
    .split('**')
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((part) => part.text);

/** Join truthy class names. */
export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ');
