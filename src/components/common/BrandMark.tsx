import React from 'react';
import {BRAND} from '../../config/brand';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({inverted = false, className = ''}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={inverted ? BRAND.colors.mutedGold : BRAND.colors.primaryEmerald}
          fillOpacity={inverted ? '0.18' : '1'}
        />
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          stroke={BRAND.colors.mutedGold}
          strokeOpacity={inverted ? '0.65' : '0.45'}
          strokeWidth="1"
        />
        <path
          d="M16 6.5C12.7 9.4 10 12.9 10 17.6V24.5H22V17.6C22 12.9 19.3 9.4 16 6.5Z"
          fill={inverted ? BRAND.colors.softWhite : BRAND.colors.deepGreen}
          stroke={BRAND.colors.mutedGold}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M16 11C14.1 12.9 12.7 15.1 12.7 18.2V22.2H19.3V18.2C19.3 15.1 17.9 12.9 16 11Z"
          fill={inverted ? BRAND.colors.deepGreen : BRAND.colors.softWhite}
        />
        <circle
          cx="16"
          cy="16.7"
          r="1.45"
          fill={inverted ? BRAND.colors.mutedGold : BRAND.colors.primaryEmerald}
        />
      </svg>
      <span
        className={`font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight ${
          inverted ? 'text-[#F5F8F6]' : 'text-[#14212B]'
        }`}
      >
        {BRAND.name}
      </span>
    </span>
  );
};
