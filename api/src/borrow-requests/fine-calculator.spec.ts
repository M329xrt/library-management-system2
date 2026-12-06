import { describe, expect, it } from 'vitest';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T10:00:00Z');

  it('returns zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-01T10:00:00Z');

    expect(calculateFine(dueDate, returnDate, 10)).toBe(0);
  });

  it('calculates a fine for a late return', () => {
    const returnDate = new Date('2026-12-04T10:00:00Z');

    expect(calculateFine(dueDate, returnDate, 10)).toBe(30);
  });
});
