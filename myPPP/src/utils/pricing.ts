import { CURRENCIES, CurrencyCode } from '../types/proposal';

export function formatNumber(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

export function getCurrencySymbol(currency: CurrencyCode): string {
  return CURRENCIES.find((c) => c.code === currency)?.symbol ?? '$';
}

export function formatAmountWithCode(amount: number, currency: CurrencyCode): string {
  return `${formatNumber(amount)} ${currency}`;
}

export function formatRateBadge(rate: number, currency: CurrencyCode): string {
  return `${formatNumber(rate)} ${currency} / hr`;
}

export function formatSymbolAmount(amount: number, currency: CurrencyCode): string {
  return `${getCurrencySymbol(currency)}${formatNumber(amount)}`;
}
