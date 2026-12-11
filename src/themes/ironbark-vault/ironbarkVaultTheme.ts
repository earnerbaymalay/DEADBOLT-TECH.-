import {defineTheme} from '@astryxdesign/core/theme';
import {stoneTheme} from '../stone/stoneTheme';
import {stonePaletteRefs} from '../stone/stonePaletteRefs.generated';

const {neutral, orange, teal} = stonePaletteRefs;

export const colorModes = ['light', 'dark'] as const;

export const ironbarkVaultTheme = defineTheme({
  name: 'ironbark-vault',
  extends: stoneTheme,
  typography: {
    scale: {base: 15, ratio: 1.25},
    body: {
      family: 'Figtree',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'Montserrat',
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
    '--color-accent': ['#0D6E52', '#34D399'],
    '--color-accent-muted': ['#0D6E521A', '#34D39926'],
    '--color-text-accent': ['#0B5D45', '#6EE7B7'],
    '--color-on-accent': ['#FFFFFF', '#052E22'],
    '--color-icon-accent': ['#0D6E52', '#34D399'],

    '--color-background-body': [neutral.light[95], '#0E1113'],
    '--color-background-surface': [neutral.light[100], '#161A1E'],
    '--color-background-card': [neutral.light[100], '#1A1F24'],
    '--color-background-muted': [neutral.light[90], '#21272D'],

    '--color-border': ['#D4D4D8', '#2D343C'],
    '--color-border-emphasized': ['#9A6B42', '#D97706'],
    '--color-border-control': ['#A1A1AA', '#3D4650'],

    '--color-warning': ['#B45309', '#F59E0B'],
    '--color-text-warning': ['#92400E', '#FBBF24'],
    '--color-success': ['#15803D', '#10B981'],
    '--color-info': [teal.light[40], orange.dark[70]],

    '--radius-inner': '0.25rem',
    '--radius-element': '0.5rem',
    '--radius-container': '0.75rem',
    '--radius-page': '1.25rem',
  },
});
