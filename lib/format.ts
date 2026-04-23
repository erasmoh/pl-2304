import type { ListingType } from './types';

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const areaFormatter = new Intl.NumberFormat('es-ES', {
  maximumFractionDigits: 0,
});

export function formatUSD(
  amount: number,
  options: { mode: ListingType },
): string {
  const formatted = usdFormatter.format(amount);
  return options.mode === 'rent' ? `${formatted}/mes` : formatted;
}

export function formatArea(m2: number): string {
  return `${areaFormatter.format(m2)} m²`;
}
