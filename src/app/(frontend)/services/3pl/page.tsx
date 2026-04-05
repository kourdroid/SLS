import React from 'react';
import { Hero3PL } from '@/components/3pl/Hero3PL';
import { Why3PL } from '@/components/3pl/Why3PL';
import { Domains3PL } from '@/components/3pl/Domains3PL';
import { Methodology3PL } from '@/components/3pl/Methodology3PL';

export default function ThreePLPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero3PL />
      <Why3PL />
      <Domains3PL />
      <Methodology3PL />
    </main>
  );
}
