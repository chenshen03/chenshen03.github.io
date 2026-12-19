import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import { Moon, Sun, Languages, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const NAV_ITEMS = ['home', 'publications', 'awards', 'opensource', 'services'] as const;

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme, setLanguage } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLanguageChange = () => {
    const current = i18n.resolvedLanguage?.startsWith('zh') || i18n.language?.startsWith('zh') ? 'zh' : 'en';
    const newLang = current === 'en' ? 'zh' : 'en';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          Shen Chen
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`/#${item}`}
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t(`header.${item}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
            aria-label={menuOpen ? t('header.menu_close') : t('header.menu_open')}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            onClick={handleLanguageChange}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
            aria-label="Toggle Language"
          >
            <Languages size={20} />
            <span className="sr-only">Switch Language</span>
          </button>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95">
          <div className="container mx-auto px-4 py-2 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`/#${item}`}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 border-b border-gray-100 dark:border-gray-800 last:border-b-0 transition-colors"
              >
                {t(`header.${item}`)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
