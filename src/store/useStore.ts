import { create } from 'zustand';

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: 'en' | 'zh';
  setLanguage: (lang: 'en' | 'zh') => void;
}

const THEME_KEY = 'theme';

const getInitialTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

const getInitialLanguage = (): 'en' | 'zh' => {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem('i18nextLng');
  return stored?.toLowerCase().startsWith('zh') ? 'zh' : 'en';
};

export const useStore = create<AppState>((set) => ({
  theme: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      window.localStorage.setItem(THEME_KEY, newTheme);
      return { theme: newTheme };
    }),
  language: getInitialLanguage(),
  setLanguage: (lang) => set({ language: lang }),
}));
