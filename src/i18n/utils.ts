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
  if (lang in languages) return lang as Lang;
  return defaultLang;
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
  const parts = currentPathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${targetLang}`;
  if (parts[0] === 'es' || parts[0] === 'en') {
    parts[0] = targetLang;
    return '/' + parts.join('/');
  }
  return `/${targetLang}/${parts.join('/')}`;
}
