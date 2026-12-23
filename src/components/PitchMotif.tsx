import React from 'react';

export const PitchLinesOverlay: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 600 320"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    preserveAspectRatio="xMidYMid slice"
  >
    <rect
      x="18"
      y="18"
      width="564"
      height="284"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    <line
      x1="300"
      y1="18"
      x2="300"
      y2="302"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    <circle
      cx="300"
      cy="160"
      r="48"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    <circle cx="300" cy="160" r="3" fill="currentColor" fillOpacity="0.25" />
    <rect
      x="18"
      y="86"
      width="78"
      height="148"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    <rect
      x="504"
      y="86"
      width="78"
      height="148"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    <path
      d="M96 122 C118 134, 118 186, 96 198"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
    <path
      d="M504 122 C482 134, 482 186, 504 198"
      stroke="currentColor"
      strokeOpacity="0.16"
      strokeWidth="1.5"
    />
  </svg>
);

export const FootballMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
    <polygon
      points="16,9 22,13.5 19.7,20.5 12.3,20.5 10,13.5"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <line x1="16" y1="2" x2="16" y2="9" stroke="currentColor" strokeWidth="1.5" />
    <line x1="22" y1="13.5" x2="29" y2="11" stroke="currentColor" strokeWidth="1.5" />
    <line x1="10" y1="13.5" x2="3" y2="11" stroke="currentColor" strokeWidth="1.5" />
    <line x1="19.7" y1="20.5" x2="24.5" y2="27" stroke="currentColor" strokeWidth="1.5" />
    <line x1="12.3" y1="20.5" x2="7.5" y2="27" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const StarRow: React.FC<{ count: number; max?: number; size?: number }> = ({
  count,
  max = 5,
  size = 16
}) => (
  <div className="inline-flex items-center gap-1" aria-label={`${count} z ${max} gwiazdek`}>
    {Array.from({ length: max }).map((_, idx) => {
      const filled = idx < count;
      return (
        <svg
          key={idx}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={filled ? '#EDBB00' : 'none'}
          stroke={filled ? '#EDBB00' : 'currentColor'}
          strokeWidth="2"
          strokeOpacity={filled ? 1 : 0.35}
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    })}
  </div>
);
