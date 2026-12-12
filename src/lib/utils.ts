import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Language, LocalizedText } from '@/src/types';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getLocalized(text: LocalizedText, lang: Language): string {
  return lang === 'ar' ? text.ar : text.en;
}

export function buildLocalizedPath(lang: Language, path: string): string {
  const clean = path.replace(/^\/+/, '');
  return clean ? `/${lang}/${clean}` : `/${lang}`;
}

export function formatLocalizedNumber(value: string | number, lang: Language): string {
  const str = String(value);
  if (lang !== 'ar') return str;
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return str.replace(/\d/g, (digit) => arabicDigits[Number(digit)] ?? digit);
}
