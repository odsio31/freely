import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Languages } from 'lucide-react';
import { useLanguage, useScopedLanguage } from '../contexts/LanguageContext';

function FlagUnitedKingdom() {
  return (
    <svg viewBox="0 0 60 40" className="dashboard-language-flag-svg" aria-hidden="true">
      <rect width="60" height="40" rx="5" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#FFF" strokeWidth="10" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="4.8" />
      <path d="M60 0 34 17h-5L55 0h5ZM0 0l26 17h-5L0 3V0ZM60 40 34 23h5l21 14v3ZM0 40l26-17h-5L0 37v3Z" fill="#C8102E" />
      <path d="M25 0h10v40H25Z" fill="#FFF" />
      <path d="M0 15h60v10H0Z" fill="#FFF" />
      <path d="M27 0h6v40h-6Z" fill="#C8102E" />
      <path d="M0 17h60v6H0Z" fill="#C8102E" />
    </svg>
  );
}

function FlagFrance() {
  return (
    <svg viewBox="0 0 60 40" className="dashboard-language-flag-svg" aria-hidden="true">
      <rect width="60" height="40" rx="5" fill="#FFF" />
      <path d="M0 0h20v40H0Z" fill="#0055A4" />
      <path d="M40 0h20v40H40Z" fill="#EF4135" />
    </svg>
  );
}

function FlagAlgeria() {
  return (
    <svg viewBox="0 0 60 40" className="dashboard-language-flag-svg" aria-hidden="true">
      <defs>
        <clipPath id="flag-algeria-switcher-clip">
          <rect width="60" height="40" rx="5" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-algeria-switcher-clip)">
        <rect width="30" height="40" fill="#006233" />
        <rect x="30" width="30" height="40" fill="#FFF" />
        <path
          d="M36.7 10.2a10.2 10.2 0 1 0 0 19.6 8.3 8.3 0 1 1 0-19.6Z"
          fill="#D21034"
        />
        <path
          d="m39.7 20-4.4 1.43 2.72-3.75-4.38-1.44h5.4L40.7 11l1.66 5.24h5.39l-4.36 1.44 2.7 3.75Z"
          fill="#D21034"
        />
      </g>
    </svg>
  );
}

const FLAG_COMPONENT_MAP = {
  GB: FlagUnitedKingdom,
  FR: FlagFrance,
  DZ: FlagAlgeria,
};

function FlagIcon({ flag, label }) {
  const Component = FLAG_COMPONENT_MAP[flag];

  if (!Component) {
    return (
      <span className="dashboard-language-flag-fallback" aria-hidden="true">
        {label.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return <Component />;
}

export default function LanguageSwitcher({ className = '', scope = null }) {
  const globalLanguage = useLanguage();
  const scopedLanguage = useScopedLanguage(scope);
  const { language, setLanguage, languages, isRTL } = scope ? scopedLanguage : globalLanguage;
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const activeLanguage = languages.find((entry) => entry.code === language) || languages[0];
  const scopeClass = scope ? `dashboard-language-switcher--${scope}` : 'dashboard-language-switcher--global';

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className={`dashboard-language-switcher ${scopeClass} ${className}`.trim()} ref={wrapperRef}>
      <button
        type="button"
        className="dashboard-language-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Switch language"
      >
        <span className="dashboard-language-icon-wrap" aria-hidden="true">
          <Languages className="w-4 h-4" />
        </span>
        <span className="dashboard-language-flag" aria-hidden="true">
          <FlagIcon flag={activeLanguage.flag} label={activeLanguage.label} />
        </span>
        <span className="dashboard-language-code">{activeLanguage.code.toUpperCase()}</span>
        <ChevronDown className={`dashboard-language-chevron ${isOpen ? 'open' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="dashboard-language-menu"
          role="listbox"
          aria-label="Language options"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {languages.map((entry) => {
            const selected = entry.code === language;
            return (
              <button
                key={entry.code}
                type="button"
                role="option"
                aria-selected={selected}
                className={`dashboard-language-option ${selected ? 'active' : ''}`}
                onClick={() => {
                  setLanguage(entry.code);
                  setIsOpen(false);
                }}
              >
                <span className="dashboard-language-flag" aria-hidden="true">
                  <FlagIcon flag={entry.flag} label={entry.label} />
                </span>
                <span className="dashboard-language-native">{entry.nativeLabel}</span>
                <span className="dashboard-language-label">{entry.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
