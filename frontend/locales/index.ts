import { useLanguage, Language } from '@/context/LanguageContext';
import viTranslations from './vi.json';
import enTranslations from './en.json';
import signTranslations from './sign.json';

const translations = {
  vi: viTranslations,
  en: enTranslations,
  ja: {
    ...enTranslations,
    map: {
      ...enTranslations.map,
      button: '地図',
      coming_soon: '近日公開',
      coming_soon_sign: '地図は近日公開です 🗺️',
      page_navigation: '地図ナビゲーション',
      back: '戻る',
      home: 'ホーム',
      frame_title: 'インタラクティブマップ',
      loading: '読み込み中…',
      error: '地図を読み込めません。接続を確認して、もう一度お試しください。',
      webgl_error: 'このブラウザーでは3Dマップを表示できません。',
      webgl_error_description:
        'この地図を表示するにはWebGLが必要です。ブラウザーのハードウェアアクセラレーションを有効にして再起動するか、WebGL対応のブラウザーや端末で開いてください。',
      retry: '再読み込み',
      developing: '地図を準備中です',
      developing_description: 'この工芸村のインタラクティブマップは近日公開予定です。',
    },
  },
  sign: signTranslations,
};

type TranslationKey = keyof typeof viTranslations;
type NestedTranslationKey<T> = T extends object
  ? { [K in keyof T]: K extends string ? `${K}` | `${K}.${NestedTranslationKey<T[K]>}` : never }[keyof T]
  : never;

type AllTranslationKeys = NestedTranslationKey<typeof viTranslations>;

/**
 * Type-safe translation hook
 * Usage: const t = useTranslation('landing');
 * Access: t('hero_title_1') or t.hero_title_1
 */
export function useTranslation(namespace: TranslationKey) {
  const { language } = useLanguage();
  const currentLang = (language || 'vi') as Language;

  const getTranslation = (key: string): string => {
    const namespaceData = translations[currentLang][namespace] as Record<string, string>;
    return namespaceData[key] || key;
  };

  // Return both function and object for flexible access
  const translationFunction = (key: string) => getTranslation(key);
  const translationObject = translations[currentLang][namespace] as Record<string, string>;

  return Object.assign(translationFunction, translationObject);
}

/**
 * Direct translation access without namespace
 * Usage: const t = useT(); t('landing.hero_title_1')
 */
export function useT() {
  const { language } = useLanguage();
  const currentLang = (language || 'vi') as Language;

  return (path: string): string => {
    const keys = path.split('.');
    let result: any = translations[currentLang];

    for (const key of keys) {
      result = result?.[key];
      if (result === undefined) return path;
    }

    return typeof result === 'string' ? result : path;
  };
}
