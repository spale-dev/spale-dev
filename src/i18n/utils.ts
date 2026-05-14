import en from './en.json';
import nl from './nl.json';

type Translations = typeof en;
const translations: Record<string, Translations> = { en, nl };

export function t(locale: string, key: string): string {
  const keys = key.split('.');
  let value: unknown = translations[locale] ?? translations.en;
  for (const k of keys) {
    value = (value as Record<string, unknown>)?.[k];
  }
  return typeof value === 'string' ? value : key;
}

export function tArray(locale: string, key: string): string[] {
  const keys = key.split('.');
  let value: unknown = translations[locale] ?? translations.en;
  for (const k of keys) {
    value = (value as Record<string, unknown>)?.[k];
  }
  return Array.isArray(value) ? (value as string[]) : [];
}

export function tRaw<T>(locale: string, key: string): T {
  const keys = key.split('.');
  let value: unknown = translations[locale] ?? translations.en;
  for (const k of keys) {
    value = (value as Record<string, unknown>)?.[k];
  }
  return value as T;
}

export function getAlternateUrl(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  const altLocale = parts[0] === 'en' ? 'nl' : 'en';
  const rest = parts.slice(1);
  return rest.length > 0 ? `/${altLocale}/${rest.join('/')}/` : `/${altLocale}/`;
}
