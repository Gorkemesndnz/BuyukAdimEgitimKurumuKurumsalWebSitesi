export const THEME_PRESETS = {
  ocean: {
    label: 'Okyanus',
    themeColor: '#007a92',
    backgroundColor: '#fbfdfd',
    ink: '#123d4a',
    inkSoft: '#37616c',
    brand: '#007a92',
    brandDark: '#005e73',
    accent: '#0b7f91',
    accentSoft: '#0db3c9',
    accentOnDark: '#8fe3e8',
    surface: '#e7f7fa',
    line: '#d8eaed',
  },
  navy: {
    label: 'Lacivert',
    themeColor: '#1d5d83',
    backgroundColor: '#fbfdfd',
    ink: '#183649',
    inkSoft: '#496679',
    brand: '#1d5d83',
    brandDark: '#123d59',
    accent: '#287d96',
    accentSoft: '#3ca8bc',
    accentOnDark: '#a5dce7',
    surface: '#e9f4f8',
    line: '#d9e8ee',
  },
  plum: {
    label: 'Mürdüm',
    themeColor: '#6d4c91',
    backgroundColor: '#fefcff',
    ink: '#392b43',
    inkSoft: '#66576f',
    brand: '#6d4c91',
    brandDark: '#49305f',
    accent: '#8d65b0',
    accentSoft: '#a57cc5',
    accentOnDark: '#d8bde9',
    surface: '#f3edf8',
    line: '#e6dbec',
  },
} as const

export type ThemePreset = keyof typeof THEME_PRESETS

export function isThemePreset(value: string): value is ThemePreset {
  return value in THEME_PRESETS
}

export function getThemePreset(value?: string) {
  return value && isThemePreset(value) ? value : 'ocean'
}
