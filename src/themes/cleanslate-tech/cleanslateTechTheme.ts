import {defineTheme} from '@astryxdesign/core/theme';
import {matchaTheme} from '../matcha/matchaTheme';

export const colorModes = ['light', 'dark'] as const;

export const cleanslateTechTheme = defineTheme({
  name: 'cleanslate-tech',
  extends: matchaTheme,
  typography: {
    scale: {base: 15, ratio: 1.25},
    body: {
      family: 'DM Sans',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'DM Sans',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      weights: {1: 'bold', 2: 'bold', 3: 'semibold'},
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", Monaco, Consolas, monospace',
    },
  },
  tokens: {
    '--color-accent': ['#0F766E', '#2DD4BF'],
    '--color-accent-muted': ['#0F766E14', '#2DD4BF22'],
    '--color-text-accent': ['#0F766E', '#5EEAD4'],
    '--color-on-accent': ['#FFFFFF', '#042F2E'],
    '--color-icon-accent': ['#0F766E', '#2DD4BF'],

    '--color-info': ['#1D4ED8', '#60A5FA'],
    '--color-text-info': ['#1E40AF', '#93C5FD'],

    '--color-background-body': ['#F8FAFC', '#0C1414'],
    '--color-background-surface': ['#FFFFFF', '#121E1E'],
    '--color-background-card': ['#FFFFFF', '#162424'],
    '--color-background-muted': ['#EFF6F5', '#1B2D2C'],

    '--color-text-primary': ['#0F172A', '#ECFDF5'],
    '--color-text-secondary': ['#475569', '#99B8B3'],

    '--color-border': ['#D6E3E1', '#243B39'],
    '--color-border-emphasized': ['#0F766E', '#2DD4BF'],
    '--color-border-control': ['#B8CECA', '#2E4A47'],

    '--radius-inner': '0.5rem',
    '--radius-element': '0.75rem',
    '--radius-container': '1rem',
    '--radius-page': '1.5rem',
  },
});
