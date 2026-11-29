import es from '../locales/es.json';
import en from '../locales/en.json';

export const languages = {
  es: 'ES',
  en: 'EN',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

export const ui = {
  es,
  en,
};

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'en') return 'en';
  return 'es';
}

export function useTranslations(lang: Lang) {
  return function t(key: string): string {
    const keys = key.split('.');
    let val: any = ui[lang];
    for (const k of keys) {
      if (val && val[k] !== undefined) {
        val = val[k];
      } else {
        let fallbackVal: any = ui[defaultLang];
        for (const fk of keys) {
          if (fallbackVal && fallbackVal[fk] !== undefined) {
            fallbackVal = fallbackVal[fk];
          } else {
            return key;
          }
        }
        return fallbackVal ?? key;
      }
    }
    return typeof val === 'string' ? val : key;
  };
}

export function getRouteForLang(currentPathname: string, targetLang: Lang): string {
  const normalized = currentPathname.replace(/\/$/, '') || '/';

  if (targetLang === 'en') {
    if (normalized === '/') return '/en';
    if (normalized.startsWith('/en')) return normalized;
    return `/en${normalized}`;
  } else {
    // Default language (es) without prefix
    if (normalized === '/en') return '/';
    if (normalized.startsWith('/en/')) {
      return normalized.replace(/^\/en/, '') || '/';
    }
    return normalized;
  }
}
