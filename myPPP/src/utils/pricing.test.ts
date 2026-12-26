import { describe, expect, it } from 'vitest';
import {
  formatAmountWithCode,
  formatNumber,
  formatRateBadge,
  formatSymbolAmount,
  getCurrencySymbol,
} from './pricing';

describe('pricing utilities', () => {
  it('formats numbers with US thousands separators and rounding', () => {
    expect(formatNumber(0)).toBe('0');
    expect(formatNumber(1530)).toBe('1,530');
    expect(formatNumber(2890.6)).toBe('2,891');
  });

  it('returns the correct currency symbol', () => {
    expect(getCurrencySymbol('USD($)')).toBe('$');
    expect(getCurrencySymbol('EUR(€)')).toBe('€');
    expect(getCurrencySymbol('GBP(£)')).toBe('£');
    expect(getCurrencySymbol('INR(₹)')).toBe('₹');
  });

  it('formats amounts with currency code', () => {
    expect(formatAmountWithCode(1530, 'USD($)')).toBe('1,530 USD($)');
    expect(formatAmountWithCode(850, 'EUR(€)')).toBe('850 EUR(€)');
  });

  it('formats rate badge in exact PRD format', () => {
    expect(formatRateBadge(85, 'USD($)')).toBe('85 USD($) / hr');
    expect(formatRateBadge(1200, 'INR(₹)')).toBe('1,200 INR(₹) / hr');
  });

  it('formats symbol-prefixed amounts', () => {
    expect(formatSymbolAmount(510, 'USD($)')).toBe('$510');
    expect(formatSymbolAmount(1020, 'GBP(£)')).toBe('£1,020');
  });
});
