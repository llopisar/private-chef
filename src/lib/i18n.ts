import en from '@/messages/en.json';
import es from '@/messages/es.json';
import pt from '@/messages/pt.json';
import { defaultLocale, isLocale, Locale, locales } from '@/lib/locales';

const dictionaries = {
  en,
  es,
  pt
} as const;

export type Messages = (typeof dictionaries)['en'];

function flatten(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) {
    return [prefix];
  }

  return Object.entries(obj as Record<string, unknown>).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) {
      return [next];
    }
    return flatten(value, next);
  });
}

const baseKeys = flatten(dictionaries.en).sort();

for (const locale of locales) {
  const keys = flatten(dictionaries[locale]).sort();
  if (keys.join('|') !== baseKeys.join('|')) {
    throw new Error(`Translation key mismatch for locale: ${locale}`);
  }
}

export function resolveLocale(candidate: string): Locale {
  if (isLocale(candidate)) {
    return candidate;
  }
  return defaultLocale;
}

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

export function t(locale: Locale) {
  return getMessages(locale);
}
