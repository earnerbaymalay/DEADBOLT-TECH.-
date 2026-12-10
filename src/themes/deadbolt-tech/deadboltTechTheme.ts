import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * Deadbolt Tech — Dark-Only Forensic Lab Theme (Forensic Cobalt)
 *
 * Navy-Noir (#080C12), Deep Slate (#0E141E), Milled Graphite (#141A24),
 * Cold Titanium (#DCE3EC), Forensic Cobalt (#2563EB), Electric Cyan (#06B6D4),
 * Signal Emerald (#10B981 — strictly reserved for Verified Boot / pass states).
 * Typography: Barlow Condensed (Display/Headings), Figtree (Body), JetBrains Mono (Code/Telemetry).
 */
export const colorModes = ['dark'] as const;

export const deadboltTechTheme = defineTheme({
  name: 'deadbolt-tech',
  extends: neutralTheme,
  typography: {
    scale: {base: 15, ratio: 1.24},
    body: {
      family: 'Figtree',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'Barlow Condensed',
      fallbacks:
        '"Arial Narrow", "Roboto Condensed", -apple-system, sans-serif',
      weights: {1: 'bold', 2: 'bold', 3: 'bold', 4: 'semibold'},
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", Monaco, Consolas, monospace',
    },
  },
  motion: {fast: 90, medium: 200, slow: 450, ratio: 0.75},
  tokens: {
    // Dark-only Forensic Cobalt lab surfaces
    '--color-background-body': '#080C12',
    '--color-background-surface': '#0E141E',
    '--color-background-card': '#141A24',
    '--color-background-popover': '#141A24',
    '--color-background-muted': '#1B2331',

    // Cold Titanium & Telemetry Slate foregrounds
    '--color-text-primary': '#DCE3EC',
    '--color-text-secondary': '#94A3B8',
    '--color-text-disabled': '#56657A',

    // Forensic Cobalt primary accent
    '--color-accent': '#2563EB',
    '--color-on-accent': '#FFFFFF',
    '--color-accent-muted': '#3B82F624',
    '--color-text-accent': '#60A5FA',
    '--color-icon-accent': '#3B82F6',

    // Electric Cyan telemetry & network accents
    '--color-info': '#06B6D4',
    '--color-info-muted': '#06B6D424',
    '--color-text-info': '#38BDF8',
    '--color-on-info': '#041E24',
    '--color-on-info-muted': '#67E8F9',

    // Signal Emerald (pass states only: Verified Boot, Titan M2, intact seal)
    '--color-success': '#10B981',
    '--color-success-muted': '#10B98124',
    '--color-text-success': '#34D399',
    '--color-on-success': '#041C14',
    '--color-on-success-muted': '#6EE7B7',

    // Amber caution & Forensic Crimson errors
    '--color-warning': '#F59E0B',
    '--color-warning-muted': '#F59E0B24',
    '--color-text-warning': '#FCD34D',
    '--color-on-warning': '#1F1300',
    '--color-on-warning-muted': '#FDE68A',

    '--color-error': '#EF4444',
    '--color-error-muted': '#EF444424',
    '--color-text-error': '#FCA5A5',
    '--color-on-error': '#230606',
    '--color-on-error-muted': '#FECACA',

    // Hairline borders, neutral steel track & overlays
    '--color-border': '#243044',
    '--color-border-emphasized': '#475569',
    '--color-border-control': '#334155',
    '--color-track': '#334155',
    '--color-skeleton': '#243044',
    '--color-neutral': '#DCE3EC14',
    '--color-overlay': '#04070CCC',
    '--color-overlay-hover': '#DCE3EC0F',
    '--color-overlay-pressed': '#DCE3EC1A',

    // Accessible Cobalt keyboard focus ring (>= 3:1 contrast)
    '--focus-outline-color': '#60A5FA',
    '--focus-outline-width': '2px',
    '--focus-outline-style': 'solid',
    '--focus-outline-offset': '3px',

    // Sharp machined corners (0.125rem - 0.5rem)
    '--radius-none': '0px',
    '--radius-inner': '0.125rem',
    '--radius-element': '0.25rem',
    '--radius-container': '0.375rem',
    '--radius-page': '0.5rem',
  },
  adaptations: {
    rules: [
      {
        when: {pointer: 'coarse'},
        value: {
          tokens: {
            '--size-element-sm': '44px',
            '--size-element-md': '44px',
            '--size-element-lg': '48px',
          },
        },
      },
    ],
  },
  components: {
    switch: {
      base: {
        '--color-background-gray': 'var(--color-border-control)',
      },
    },
    'progress-bar': {
      base: {
        '--color-background-muted': 'var(--color-border-control)',
      },
    },
    card: {
      base: {
        borderColor: 'var(--color-border)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
  },
});
