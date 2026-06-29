import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { Dropdown } from '../ui/Dropdown';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('aion_lang', lng);
  };

  const items = [
    {
      label: 'Türkçe',
      onClick: () => changeLanguage('tr'),
      icon: <span className="text-base">🇹🇷</span>,
    },
    {
      label: 'English',
      onClick: () => changeLanguage('en'),
      icon: <span className="text-base">🇬🇧</span>,
    },
  ];

  const currentFlag = i18n.language.startsWith('tr') ? '🇹🇷' : '🇬🇧';

  return (
    <Dropdown
      trigger={
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors">
          <Globe className="w-4 h-4 text-white/60" />
          <span>{currentFlag}</span>
        </button>
      }
      items={items}
      align="right"
    />
  );
};
export default LanguageSwitcher;
