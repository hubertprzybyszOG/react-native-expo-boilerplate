export const SCREENS = {
  // auth screens
  login: '/login',

  // app screens
  home: '/',
} as const;

export const THEME_MODE = {
  light: 'light',
  dark: 'dark',
} as const;

export type ThemeMode = (typeof THEME_MODE)[keyof typeof THEME_MODE];
