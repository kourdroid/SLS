import React from 'react';

export const SLSLogo = ({ className = '', width = 120, height = 40 }: { className?: string, width?: number, height?: number }) => (
  <svg
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="SLS Partner Logo"
  >
    {/* Placeholder for the actual SLS logo */}
    <rect width={width} height={height} rx="4" fill="var(--color-stone-900)" />
    <text
      x="50%"
      y="50%"
      dominantBaseline="middle"
      textAnchor="middle"
      fill="var(--color-primary)"
      fontFamily="var(--font-rubik)"
      fontWeight="bold"
      fontSize="20"
    >
      SLS
    </text>
  </svg>
);
