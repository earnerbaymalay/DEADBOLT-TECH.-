import type {SVGProps} from 'react';
import * as stylex from '@stylexjs/stylex';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {colorVars} from '@astryxdesign/core/theme/tokens.stylex';

interface DeadboltLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

function DeadboltPinDisplaySvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="none" {...props}>
      <path
        d="M14 26 L18 22 H52 A38 38 0 0 1 86 43 H76.72 A30 30 0 0 0 52 30 H24 L22 32 V88 L24 90 H52 A30 30 0 0 0 76.72 77 H86 A38 38 0 0 1 52 98 H18 L14 94 Z"
        fill="var(--color-text-primary)"
      />
      <path
        d="M28 38 L30 36 H34 L36 38 V82 L34 84 H30 L28 82 Z"
        fill="var(--color-text-primary)"
      />
      <path
        fillRule="evenodd"
        d="M42 50 L45 47 H80 V73 H45 L42 70 Z M57 54.5 A5.5 5.5 0 1 0 57 65.5 A5.5 5.5 0 0 0 61.9 62.5 H75 V57.5 H61.9 A5.5 5.5 0 0 0 57 54.5 Z"
        fill="var(--color-accent)"
      />
      <path
        fillRule="evenodd"
        d="M80 47 H102 L106 51 V69 L102 73 H80 Z M86 53 V67 H90 V53 Z M94 53 V67 H98 V53 Z"
        fill="var(--color-info)"
      />
    </svg>
  );
}

function DeadboltPinMicroSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="none" {...props}>
      <path
        d="M12 25 L16 21 H52 A39 39 0 0 1 86.06 41 H73.91 A29 29 0 0 0 52 31 H22 L21 32 V88 L22 89 H52 A29 29 0 0 0 73.91 79 H86.06 A39 39 0 0 1 52 99 H16 L12 95 Z"
        fill="var(--color-text-primary)"
      />
      <path
        d="M29 37 L31 35 H35 L37 37 V83 L35 85 H31 L29 83 Z"
        fill="var(--color-text-primary)"
      />
      <path
        fillRule="evenodd"
        d="M44 48 L47 45 H80 V75 H47 L44 72 Z M58 53.5 A6.5 6.5 0 1 0 58 66.5 A6.5 6.5 0 0 0 63.6 63.25 H75 V56.75 H63.6 A6.5 6.5 0 0 0 58 53.5 Z"
        fill="var(--color-accent)"
      />
      <path
        fillRule="evenodd"
        d="M80 45 H104 L108 49 V71 L104 75 H80 Z M88 51 V69 H95 V51 Z"
        fill="var(--color-text-info)"
      />
    </svg>
  );
}

const styles = stylex.create({
  wordmarkBase: {
    fontFamily: 'var(--font-family-heading)',
    fontWeight: 700,
    letterSpacing: '0.03em',
    lineHeight: 0.95,
    textTransform: 'uppercase',
    color: colorVars['--color-text-primary'],
    display: 'inline-flex',
    alignItems: 'baseline',
  },
  wordmarkSm: {
    fontSize: '1.35rem',
  },
  wordmarkMd: {
    fontSize: '1.75rem',
  },
  wordmarkLg: {
    fontSize: '2.1rem',
    whiteSpace: 'nowrap',
  },
  dot: {
    color: colorVars['--color-icon-accent'],
    marginLeft: '0.06em',
  },
  tagline: {
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  markSm: {
    width: '1.85rem',
    height: '1.85rem',
    flexShrink: 0,
  },
  markMd: {
    width: '2.4rem',
    height: '2.4rem',
    flexShrink: 0,
  },
  markLg: {
    width: '3.25rem',
    height: '3.25rem',
    flexShrink: 0,
  },
});

export function DeadboltLogo({
  size = 'md',
  showTagline = false,
}: DeadboltLogoProps) {
  const markStyle =
    size === 'lg'
      ? styles.markLg
      : size === 'sm'
        ? styles.markSm
        : styles.markMd;
  const wordmarkSize =
    size === 'lg'
      ? styles.wordmarkLg
      : size === 'sm'
        ? styles.wordmarkSm
        : styles.wordmarkMd;

  return (
    <HStack gap={3} vAlign="center">
      <Icon
        icon={size === 'sm' ? DeadboltPinMicroSvg : DeadboltPinDisplaySvg}
        xstyle={markStyle}
      />

      <VStack gap={0.5}>
        <Text xstyle={[styles.wordmarkBase, wordmarkSize]}>
          DEADBOLT TECH<Text xstyle={styles.dot}>.</Text>
        </Text>
        {showTagline && (
          <Text type="code" size="2xs" color="secondary" xstyle={styles.tagline}>
            Verifiable Endpoints. Zero Telemetry.
          </Text>
        )}
      </VStack>
    </HStack>
  );
}
