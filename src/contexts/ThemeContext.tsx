/**
 * Theme Context for Dark/Light Mode Management
 * Optimized for performance with debounced updates and RAF
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
  useRef,
  useMemo,
} from 'react';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeMode;
}

const THEME_STORAGE_KEY = 'app-theme-mode';

// Debounce utility for performance optimization
const debounce = <T extends (...args: any[]) => void>(
  func: T,
  wait: number,
): T => {
  let timeout: NodeJS.Timeout;
  return ((...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(undefined, args), wait);
  }) as T;
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'dark',
}) => {
  // Initialize theme from localStorage or default
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode;
      return savedTheme || defaultTheme;
    } catch {
      return defaultTheme;
    }
  });

  const updateTimeoutRef = useRef<number>();
  const isInitializedRef = useRef(false);

  // Optimized CSS custom properties update using RAF
  const updateCSSCustomPropertiesOptimized = useCallback(
    (themeMode: ThemeMode) => {
      // Cancel any pending updates
      if (updateTimeoutRef.current) {
        cancelAnimationFrame(updateTimeoutRef.current);
      }

      // Batch CSS updates in next animation frame
      updateTimeoutRef.current = requestAnimationFrame(() => {
        const root = document.documentElement;

        // Use CSS class approach for better performance
        root.setAttribute('data-theme', themeMode);

        // Batch all CSS custom property updates
        const updates: Record<string, string> = {};

        if (themeMode === 'dark') {
          Object.assign(updates, {
            '--color-bg-primary': '#191919',
            '--color-bg-secondary': '#222222',
            '--color-bg-tertiary': '#2a2a2a',
            '--color-text-primary': '#ffffff',
            '--color-text-secondary': 'rgba(255, 255, 255, 0.8)',
            '--color-text-tertiary': 'rgba(255, 255, 255, 0.6)',
            '--color-border-primary': 'rgba(255, 255, 255, 0.2)',
            '--color-border-secondary': 'rgba(255, 255, 255, 0.1)',
            '--color-surface-hover': 'rgba(255, 255, 255, 0.05)',
            '--color-surface-active': 'rgba(255, 255, 255, 0.1)',
            '--color-shadow': 'rgba(0, 0, 0, 0.5)',
          });
        } else {
          Object.assign(updates, {
            '--color-bg-primary': '#ffffff',
            '--color-bg-secondary': '#f5f5f5',
            '--color-bg-tertiary': '#fafafa',
            '--color-text-primary': '#262626',
            '--color-text-secondary': 'rgba(0, 0, 0, 0.88)',
            '--color-text-tertiary': 'rgba(0, 0, 0, 0.65)',
            '--color-border-primary': '#d9d9d9',
            '--color-border-secondary': '#f0f0f0',
            '--color-surface-hover': 'rgba(0, 0, 0, 0.04)',
            '--color-surface-active': 'rgba(0, 0, 0, 0.06)',
            '--color-shadow': 'rgba(0, 0, 0, 0.15)',
          });
        }

        // Apply all updates in a single batch to minimize reflows
        Object.entries(updates).forEach(([property, value]) => {
          root.style.setProperty(property, value);
        });
      });
    },
    [updateTimeoutRef],
  );

  // Debounced localStorage update - using useMemo to create stable debounced function
  const updateLocalStorage = useMemo(
    () =>
      debounce((newTheme: ThemeMode) => {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, newTheme);
        } catch {
          // Handle localStorage errors silently
        }
      }, 100),
    [],
  );

  // Update CSS custom properties and localStorage when theme changes
  useEffect(() => {
    // Skip initial render to prevent double updates
    if (!isInitializedRef.current) {
      isInitializedRef.current = true;
      updateCSSCustomPropertiesOptimized(theme);
      return;
    }

    updateLocalStorage(theme);
    updateCSSCustomPropertiesOptimized(theme);
  }, [theme, updateLocalStorage, updateCSSCustomPropertiesOptimized]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (updateTimeoutRef.current) {
        cancelAnimationFrame(updateTimeoutRef.current);
      }
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setTheme = useCallback((newTheme: ThemeMode) => {
    setThemeState(newTheme);
  }, []);

  const value: ThemeContextType = {
    theme,
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
