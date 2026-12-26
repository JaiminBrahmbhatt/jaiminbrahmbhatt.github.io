import {defineTheme} from '@astryxdesign/core/theme';

/** Security-print inks: cobalt, rose and mint on white. Values are [light, dark]. */
export const engravedTheme = defineTheme({
  name: 'engraved',
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'Archivo', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'Archivo', fallbacks: 'system-ui, sans-serif', weight: 'semibold'},
  },
  radius: {base: 2, multiplier: 1},
  motion: {fast: 120, medium: 260, ratio: 0.75},
  tokens: {
    '--color-accent': ['#2230c9', '#ffc2d1'],
    '--color-on-accent': ['#ffffff', '#0d1038'],
    '--color-background-body': ['#ffffff', '#0d1038'],
    '--color-background-surface': ['#ffffff', '#0d1038'],
    '--color-background-card': ['#ffffff', '#171b52'],
    '--color-background-muted': ['#ffe3ea', '#1b2060'],
    '--color-text-primary': ['#0d1038', '#ffffff'],
    '--color-text-secondary': ['#4d5078', '#bfc3ea'],
    '--color-text-accent': ['#2230c9', '#ffc2d1'],
    '--color-icon-accent': ['#2230c9', '#ffc2d1'],
    '--color-neutral': ['#e6e8fb', '#2a307c'],
    '--text-large-weight': 'var(--font-weight-normal)',
    '--color-border': ['#cfd2f0', '#343a86'],
  },
});
