import { createContext, useContext, useEffect, useState } from 'react';

export const themes = [
  {
    id: 'neon-growth',
    name: 'Cyber Neon Lime',
    label: 'Neon Lime (Main)',
    primaryColor: '#080c0a',
    accentColor: '#84cc16',
    isDark: true,
    tagline: 'Cyber Growth High-Impact Neon Lime Aesthetic',
  },
  {
    id: 'aurora-velvet',
    name: 'Aurora Velvet',
    label: 'Royal Violet',
    primaryColor: '#0c0e18',
    accentColor: '#a855f7',
    isDark: true,
    tagline: 'Aurora Studio Midnight Purple Editorial',
  },
  {
    id: 'crimson-bold',
    name: 'Crimson Billboard',
    label: 'Red & Black',
    primaryColor: '#08080a',
    accentColor: '#ef4444',
    isDark: true,
    tagline: 'Bold Editorial Red & Black',
  },
  {
    id: 'mono-studio',
    name: 'Mono Dark Studio',
    label: 'Obsidian Mono',
    primaryColor: '#000000',
    accentColor: '#f43f5e',
    isDark: true,
    tagline: 'High-Contrast Studio Luxury',
  },
  {
    id: 'editorial-ivory',
    name: 'Editorial White / Crimson',
    label: 'Clean Light',
    primaryColor: '#ffffff',
    accentColor: '#ef4444',
    isDark: false,
    tagline: 'Clean White Scandinavian Aesthetic with Crimson Accents',
  },
];

const ThemeContext = createContext(undefined);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'neon-growth';
    const saved = localStorage.getItem('yasin_portfolio_theme');
    return saved && themes.some((t) => t.id === saved) ? saved : 'neon-growth';
  });

  useEffect(() => {
    const meta = themes.find((t) => t.id === theme) || themes[0];
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-theme-dark', meta.isDark ? 'true' : 'false');
    localStorage.setItem('yasin_portfolio_theme', theme);
  }, [theme]);

  const setTheme = (newTheme) => {
    if (themes.some((t) => t.id === newTheme)) {
      setThemeState(newTheme);
    }
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'editorial-ivory' ? 'neon-growth' : 'editorial-ivory'));
  };

  const currentMeta = themes.find((t) => t.id === theme) || themes[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, currentMeta }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
