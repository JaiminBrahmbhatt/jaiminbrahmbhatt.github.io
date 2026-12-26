import {defineTheme} from '@astryxdesign/core/theme';

/** Warm paper, slate ink, clay accent. Values are [light, dark]. */
export const paperTheme = defineTheme({
  name: 'paper',
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'Hanken Grotesk', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'Source Serif 4', fallbacks: 'Georgia, serif', weight: 'normal'},
  },
  radius: {base: 5, multiplier: 1.4},
  motion: {fast: 160, medium: 380, ratio: 0.75},
  tokens: {
    '--color-accent': ['#141413', '#faf9f5'],
    '--color-on-accent': ['#faf9f5', '#141413'],
    '--color-background-body': ['#faf9f5', '#1f1e1d'],
    '--color-background-surface': ['#faf9f5', '#1f1e1d'],
    '--color-background-card': ['#ffffff', '#2a2927'],
    '--color-background-muted': ['#f0eee6', '#302f2c'],
    '--color-text-primary': ['#141413', '#faf9f5'],
    '--color-text-secondary': ['#5e5d59', '#b5b2a8'],
    '--color-text-accent': ['#9c4526', '#eb9f84'],
    '--color-icon-accent': ['#9c4526', '#eb9f84'],
    '--color-neutral': ['#e8e5da', '#403e3a'],
    '--text-large-weight': 'var(--font-weight-normal)',
    '--color-border': ['#dedbd0', '#403e3a'],
  },
});
