import en from './dictionaries/en';
import zh from './dictionaries/zh';
import type { Locale } from './config';

export type { Dictionary } from './dictionaries/en';

const dictionaries = { en, zh };

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? en;
}
