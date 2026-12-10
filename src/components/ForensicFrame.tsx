import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { formatAud } from '../data/hardwareCatalog';

interface ForensicFrameProps {
  children: React.ReactNode;
  className?: string;
  chamfered?: boolean;
  showBrackets?: boolean;
  showRuler?: boolean;
  accent?: 'slate' | 'cobalt' | 'emerald';
  delay?: number;
}

/**
 * Bespoke machined forensic enclosure frame with precision 45° corner chamfers,
 * subtle CAD calibration L-brackets, and hardware-accelerated entrance motion.
 */
export const ForensicFrame: React.FC<ForensicFrameProps> = ({
  children,
  className = '',
  chamfered = false,
  showBrackets = true,
  showRuler = false,
  accent = 'slate',
  delay = 0,
}) => {
  const bracketColor =
    accent === 'cobalt'
      ? 'border-[#3B82F6]/70'
      : accent === 'emerald'
        ? 'border-[#10B981]/65'
        : 'border-[#3B82F6]/40';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative bg-[#141A24] border border-[#243042] ${
        chamfered ? 'chamfer-panel' : 'rounded-[2px]'
      } ${className}`}
    >
      {showRuler && (
        <div
          aria-hidden="true"
          className="h-1.5 w-full blueprint-ticks border-b border-[#243042]/70 opacity-65"
        />
      )}

      {showBrackets && !chamfered && (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-t-2 border-l-2 ${bracketColor}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-[1px] -right-[1px] w-2.5 h-2.5 border-t-2 border-r-2 ${bracketColor}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-[1px] -left-[1px] w-2.5 h-2.5 border-b-2 border-l-2 ${bracketColor}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-b-2 border-r-2 ${bracketColor}`}
          />
        </>
      )}

      {children}
    </motion.div>
  );
};

interface AnimatedAudPriceProps {
  value: number;
  className?: string;
  'data-testid'?: string;
}

/**
 * Smoothly interpolates live AUD pricing readouts when users change hardware models,
 * storage tiers, grades, or security add-ons.
 */
export const AnimatedAudPrice: React.FC<AnimatedAudPriceProps> = ({
  value,
  className = '',
  'data-testid': testId,
}) => {
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    const startValue = displayValue;
    const delta = value - startValue;
    if (Math.abs(delta) < 0.5) {
      setDisplayValue(value);
      return;
    }

    const durationMs = 210;
    const startTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTs) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startValue + delta * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span data-testid={testId} className={`tabular-nums ${className}`}>
      {formatAud(displayValue)}
    </span>
  );
};
