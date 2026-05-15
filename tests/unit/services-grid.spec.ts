import { expect, test } from 'vitest';
import { render } from '@testing-library/react';
import { ServicesGrid } from '../../src/components/ServicesGrid';

test('ServicesGrid renders with hover:-translate-y-1 class on cards', () => {
  const { container } = render(<ServicesGrid />);
  const cards = container.querySelectorAll('.bg-white.p-10.rounded-2xl');

  expect(cards.length).toBeGreaterThan(0);
  cards.forEach(card => {
    expect(card.className).toContain('hover:-translate-y-1');
  });
});
