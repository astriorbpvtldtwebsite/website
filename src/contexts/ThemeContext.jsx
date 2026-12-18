import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { runSymbioteTransition } from '../utils/symbioteTransition';

const ThemeContext = createContext();

const getSystemTheme = () => {
  try {
    if (typeof window !== 'undefined' && window.matchMedia) {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    }
  } catch (e) {
    // If detection fails, use light theme as default
  }
  return 'light';
};

// Reading localStorage throws (SecurityError) when the browser blocks site
// storage, e.g. Chrome with cookies blocked. Unguarded, that blanked the site.
const readSavedTheme = () => {
  try {
    return window.localStorage.getItem('theme');
  } catch {
    return null;
  }
};

const applyThemeToDocument = (theme) => {
  const root = window.document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(theme);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', theme === 'light' ? '#F1ECE6' : '#071616');
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch (e) {
      // Fallback if localStorage is inaccessible
    }
    return getSystemTheme();
  });

  // The theme the page actually shows right now. A toggle reads it at the moment the
  // change runs (not at click time), so fast repeated clicks still alternate correctly.
  const themeRef = useRef(theme);

  // Apply theme classes and meta theme-color to document
  useEffect(() => {
    themeRef.current = theme;
    applyThemeToDocument(theme);
  }, [theme]);

  // Listen to live OS system theme preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    try {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      if (!mediaQuery) return;

      const handleSystemThemeChange = (e) => {
        try {
          const savedTheme = localStorage.getItem('theme');
          // Only react to OS changes if the user hasn't explicitly locked a preference
          if (!savedTheme) {
            setTheme(e.matches ? 'dark' : 'light');
          }
        } catch (err) {
          setTheme('light');
        }
      };

      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleSystemThemeChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleSystemThemeChange);
      }

      return () => {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener('change', handleSystemThemeChange);
        } else if (mediaQuery.removeListener) {
          mediaQuery.removeListener(handleSystemThemeChange);
        }
      };
    } catch (e) {
      // matchMedia listener setup failed gracefully
    }
  }, []);

  // `originEl` is the clicked toggle: the new theme spreads out from it. Called as
  // onClick={toggleTheme} it receives an event instead, and spreads from the centre.
  const toggleTheme = (originEl) => {
    const origin = typeof Element !== 'undefined' && originEl instanceof Element ? originEl : null;
    runSymbioteTransition(origin, () => {
      // Runs inside the view transition: the DOM must be final when this returns,
      // so the browser's "after" snapshot shows the new theme.
      const nextTheme = themeRef.current === 'light' ? 'dark' : 'light';
      themeRef.current = nextTheme;
      applyThemeToDocument(nextTheme);
      try {
        localStorage.setItem('theme', nextTheme);
      } catch (e) {
        // Fallback if localStorage is disabled
      }
      flushSync(() => setTheme(nextTheme));
    });
  };

  const resetToSystemTheme = () => {
    try {
      localStorage.removeItem('theme');
    } catch (e) {
      // Fallback
    }
    setTheme(getSystemTheme());
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        resetToSystemTheme,
        isSystemTheme: !readSavedTheme(),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

