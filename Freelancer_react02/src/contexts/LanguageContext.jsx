import { createContext, useContext, useMemo, useState } from 'react';

const LANGUAGE_STORAGE_KEY = 'app_language_global';
const SCOPED_LANGUAGE_STORAGE_KEY = 'app_language_scoped';

const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: 'GB' },
  { code: 'fr', label: 'French', nativeLabel: 'Francais', flag: 'FR' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', flag: 'DZ' },
];

const LanguageContext = createContext(null);

function safeGetItem(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage errors in private/incognito environments
  }
}

function isSupportedLanguage(code) {
  return LANGUAGES.some((entry) => entry.code === code);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const stored = safeGetItem(LANGUAGE_STORAGE_KEY, 'en');
    return isSupportedLanguage(stored) ? stored : 'en';
  });

  const [scopedLanguageMap, setScopedLanguageMap] = useState(() => {
    try {
      const raw = safeGetItem(SCOPED_LANGUAGE_STORAGE_KEY, '{}');
      const parsed = JSON.parse(raw || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  const setLanguage = (nextLanguage) => {
    if (!isSupportedLanguage(nextLanguage)) {
      return;
    }
    setLanguageState(nextLanguage);
    safeSetItem(LANGUAGE_STORAGE_KEY, nextLanguage);
  };

  const getScopedLanguage = (scope) => {
    if (!scope) {
      return language;
    }
    const scoped = scopedLanguageMap[scope];
    return isSupportedLanguage(scoped) ? scoped : language;
  };

  const setScopedLanguage = (scope, nextLanguage) => {
    if (!scope || !isSupportedLanguage(nextLanguage)) {
      return;
    }
    setScopedLanguageMap((prev) => {
      const next = { ...prev, [scope]: nextLanguage };
      safeSetItem(SCOPED_LANGUAGE_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const contextValue = useMemo(
    () => ({
      language,
      setLanguage,
      languages: LANGUAGES,
      isRTL: language === 'ar',
      getScopedLanguage,
      setScopedLanguage,
      t: (key) => key,
    }),
    [language, scopedLanguageMap]
  );

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const contextValue = useContext(LanguageContext);
  if (!contextValue) {
    return {
      language: 'en',
      setLanguage: () => {},
      languages: LANGUAGES,
      isRTL: false,
      t: (key) => key,
    };
  }

  return {
    language: contextValue.language,
    setLanguage: contextValue.setLanguage,
    languages: contextValue.languages,
    isRTL: contextValue.isRTL,
    t: contextValue.t,
  };
}

export function useScopedLanguage(scope = null) {
  const contextValue = useContext(LanguageContext);
  if (!contextValue) {
    return {
      language: 'en',
      setLanguage: () => {},
      languages: LANGUAGES,
      isRTL: false,
      t: (key) => key,
    };
  }

  const language = contextValue.getScopedLanguage(scope);
  return {
    language,
    setLanguage: (nextLanguage) => contextValue.setScopedLanguage(scope, nextLanguage),
    languages: contextValue.languages,
    isRTL: language === 'ar',
    t: contextValue.t,
  };
}
