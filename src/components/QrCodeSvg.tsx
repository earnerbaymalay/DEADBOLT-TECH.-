import React, { useMemo } from 'react';
import { generateQrMatrix, QR_SIZE } from '../utils/qrMatrix';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  fgColor?: string;
  bgColor?: string;
  className?: string;
}

export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({
  value,
  size = 64,
  fgColor = '#080C12',
  bgColor = '#DCE3EC',
  className = '',
}) => {
  const matrix = useMemo(() => generateQrMatrix(value), [value]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`}
      className={className}
      role="img"
      aria-label={`Verification QR code for ${value}`}
    >
      <rect x="-1" y="-1" width={QR_SIZE + 2} height={QR_SIZE + 2} fill={bgColor} />
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill={fgColor} />
          ) : null,
        ),
      )}
    </svg>
  );
};
