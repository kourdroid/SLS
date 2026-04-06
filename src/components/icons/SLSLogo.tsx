import React from 'react';
import Image from 'next/image';

export const SLSLogo = ({ className = '', width = 180, height = 50 }: { className?: string, width?: number, height?: number }) => (
  <Image 
    src="/light logo.svg" 
    alt="SLS Partner Logo" 
    width={width} 
    height={height} 
    className={`object-contain ${className}`}
    priority
  />
);
