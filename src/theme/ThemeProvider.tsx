import React, { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { palettes } from './colors';
import { ThemeContext } from './ThemeContext';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();

  const themeMode: 'light' | 'dark' =
    systemScheme === 'dark' ? 'dark' : 'light';

  const colors = useMemo(
    () => (themeMode === 'dark' ? palettes.dark : palettes.light),
    [themeMode],
  );

  return (
    <ThemeContext.Provider value={{ colors, themeMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
