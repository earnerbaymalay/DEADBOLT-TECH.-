import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '../neutral/neutralTheme';

export const colorModes = ['light', 'dark'] as const;

export const kestrelSecTheme = defineTheme({
  name: 'kestrel-sec',
  extends: neutralTheme,
  typography: {
    scale: {base: 14, ratio: 1.22},
    body: {
      family: 'Figtree',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'Figtree',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      weights: {1: 'bold', 2: 'bold', 3: 'semibold', 4: 'semibold'},
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", Monaco, Consolas, monospace',
    },
  },
  motion: {fast: 90, medium: 200, slow: 450, ratio: 0.75},
  tokens: {
    '--color-accent': ['#059669', '#22D3EE'],
    '--color-accent-muted': ['#0596691A', '#22D3EE24'],
    '--color-text-accent': ['#047857', '#67E8F9'],
    '--color-on-accent': ['#FFFFFF', '#041E24'],
    '--color-icon-accent': ['#059669', '#22D3EE'],

    '--color-background-body': ['#F1F5F9', '#090D16'],
    '--color-background-surface': ['#FFFFFF', '#111827'],
    '--color-background-card': ['#FFFFFF', '#141C2B'],
    '--color-background-popover': ['#FFFFFF', '#141C2B'],
    '--color-background-muted': ['#E2E8F0', '#1E293B'],

    '--color-text-primary': ['#0F172A', '#F1F5F9'],
    '--color-text-secondary': ['#475569', '#94A3B8'],

    '--color-border': ['#CBD5E1', '#263244'],
    '--color-border-emphasized': ['#059669', '#22D3EE'],
    '--color-border-control': ['#94A3B8', '#334155'],

    '--radius-inner': '0.125rem',
    '--radius-element': '0.25rem',
    '--radius-container': '0.375rem',
    '--radius-page': '0.5rem',
  },
});
