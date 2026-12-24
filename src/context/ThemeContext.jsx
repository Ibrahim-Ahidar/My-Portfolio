import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

// data-theme on <html> is the source of truth; index.html sets it before first paint
const listeners = new Set();
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const readTheme = () =>
  document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
const getServerSnapshot = () => 'light';

export const ThemeProvider = ({ children }) => {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);

  // Save on first visit too. Reads the DOM: `theme` is still 'light' while hydrating
  useEffect(() => {
    const current = readTheme();
    document.documentElement.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = readTheme() === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
