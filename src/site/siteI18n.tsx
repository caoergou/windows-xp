import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from './locales/en.json';
import zh from './locales/zh.json';

/**
 * Site i18n (#160), deliberately **isolated** from the engine's i18next
 * instance. Each landing URL has one language (`/` is English, `/zh/` is
 * Chinese) and passes it in as `lang`; pages without a localized URL (/lab/)
 * follow the browser. Flat dotted keys; English is the fallback.
 */
export type SiteLang = 'en' | 'zh';

const LOCALES: Record<SiteLang, Record<string, string>> = { en, zh };

interface SiteI18n {
  lang: SiteLang;
  t: (key: string) => string;
}

const SiteI18nContext = createContext<SiteI18n | null>(null);

const detectLang = (): SiteLang =>
  navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en';

export const SiteI18nProvider: React.FC<{ lang?: SiteLang; children: React.ReactNode }> = ({
  lang: pageLang,
  children,
}) => {
  const [detected] = useState<SiteLang>(detectLang);
  const lang = pageLang ?? detected;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<SiteI18n>(
    () => ({ lang, t: (key: string) => LOCALES[lang][key] ?? LOCALES.en[key] ?? key }),
    [lang]
  );

  return <SiteI18nContext.Provider value={value}>{children}</SiteI18nContext.Provider>;
};

export const useSiteI18n = (): SiteI18n => {
  const ctx = useContext(SiteI18nContext);
  if (!ctx) throw new Error('useSiteI18n must be used within a SiteI18nProvider');
  return ctx;
};
