export interface ColorPalette {
  mode: 'light' | 'dark';

  backgroundGradient: [string, string, string];
  cardGradient: [string, string, string];

  surface: string;
  surfaceDark: string;
  surfaceElevated: string;
  surfaceChip: string;

  cardBorder: string;
  chipBorder: string;

  imagePlaceholder: string;
  overlay: string;

  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textMuted: string;
  textHighlight: string;
  textWhite: string;
  textInverse: string;

  accent: string;
  ratingStars: string;
  error: string;

  buttonPrimaryBg: string;
  buttonPrimaryText: string;
  buttonSecondaryBg: string;
  buttonSecondaryBorder: string;
  buttonDisabledBg: string;
  buttonDisabledBorder: string;
  buttonDisabledText: string;

  statusOpenBg: string;
  statusOpenBorder: string;
  statusOpenText: string;

  headerBg: string;
  headerTint: string;
  tabBarBg: string;
  tabBarBorder: string;
  tabBarActive: string;
  tabBarInactive: string;

  backdrop: string;
  sheetHandle: string;

  loader: string;
  separator: string;
}

export const dark: ColorPalette = {
  mode: 'dark',

  backgroundGradient: ['#020617', '#05061f', '#020617'],
  cardGradient: ['#090b1f', '#0b1025', '#090b1f'],

  surface: '#020617',
  surfaceDark: '#020314',
  surfaceElevated: '#0b1120',
  surfaceChip: '#111827',

  cardBorder: '#1f2937',
  chipBorder: '#1f2937',

  imagePlaceholder: '#0f172a',
  overlay: 'rgba(3,7,18,0.85)',

  textPrimary: '#f9fafb',
  textSecondary: '#e5e7eb',
  textTertiary: '#cbd5f5',
  textMuted: '#9ca3af',
  textHighlight: '#ffffff',
  textWhite: '#ffffff',
  textInverse: '#020617',

  accent: '#38bdf8',
  ratingStars: '#facc15',
  error: '#f97373',

  buttonPrimaryBg: '#38bdf8',
  buttonPrimaryText: '#020617',
  buttonSecondaryBg: '#020617',
  buttonSecondaryBorder: '#38bdf8',
  buttonDisabledBg: '#020617',
  buttonDisabledBorder: '#111827',
  buttonDisabledText: '#4b5563',

  statusOpenBg: 'rgba(22,163,74,0.12)',
  statusOpenBorder: '#22c55e',
  statusOpenText: '#bbf7d0',

  headerBg: 'rgba(2,6,23,0.9)',
  headerTint: '#e5e7eb',
  tabBarBg: 'rgba(2,6,23,0.95)',
  tabBarBorder: '#1f2937',
  tabBarActive: '#38bdf8',
  tabBarInactive: '#6b7280',

  backdrop: 'rgba(15,23,42,0.8)',
  sheetHandle: '#4b5563',

  loader: '#38bdf8',
  separator: '#111827',
};

export const light: ColorPalette = {
  mode: 'light',

  backgroundGradient: ['#f9fafb', '#e0f2fe', '#f9fafb'],
  cardGradient: ['#ffffff', '#f3f4ff', '#ffffff'],

  surface: '#ffffff',
  surfaceDark: '#eef2ff',
  surfaceElevated: '#ffffff',
  surfaceChip: '#e5e7eb',

  cardBorder: '#e5e7eb',
  chipBorder: '#d1d5db',

  imagePlaceholder: '#e0f2fe',
  overlay: 'rgba(15,23,42,0.35)',

  textPrimary: '#020617',
  textSecondary: '#111827',
  textTertiary: '#4b5563',
  textMuted: '#6b7280',
  textHighlight: '#0f172a',
  textWhite: '#ffffff',
  textInverse: '#020617',

  accent: '#ef4444',
  ratingStars: '#f59e0b',
  error: '#ef4444',

  buttonPrimaryBg: '#0284c7',
  buttonPrimaryText: '#f9fafb',
  buttonSecondaryBg: '#e0f2fe',
  buttonSecondaryBorder: '#7dd3fc',
  buttonDisabledBg: '#e5e7eb',
  buttonDisabledBorder: '#d1d5db',
  buttonDisabledText: '#9ca3af',

  statusOpenBg: '#dcfce7',
  statusOpenBorder: '#22c55e',
  statusOpenText: '#166534',

  headerBg: 'rgba(255,255,255,0.96)',
  headerTint: '#020617',
  tabBarBg: 'rgba(255,255,255,0.98)',
  tabBarBorder: '#e5e7eb',
  tabBarActive: '#0284c7',
  tabBarInactive: '#9ca3af',

  backdrop: 'rgba(15,23,42,0.25)',
  sheetHandle: '#cbd5f5',

  loader: '#0284c7',
  separator: '#e5e7eb',
};

export const palettes = { dark, light } as const;
