import { createContext, useContext } from 'react';
import { dark } from './colors';
import type { ColorPalette } from './colors';

export interface ThemeContextValue {
  colors: ColorPalette;
  themeMode: 'dark' | 'light';
}

export const ThemeContext = createContext<ThemeContextValue>({
  colors: dark,
  themeMode: 'dark',
});

export function useColors(): ColorPalette {
  return useContext(ThemeContext).colors;
}

export function useAppTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
