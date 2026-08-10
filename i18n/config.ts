export const locales = ["zh-TW", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh-TW";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
