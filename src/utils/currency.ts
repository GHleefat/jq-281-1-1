import { CURRENCIES, getRatesForBase } from '@/data/mockRates';
import type { CurrencyRate } from '@/types';

export function convertAmount(amount: number, rate: number): number {
  return amount * rate;
}

export function getCurrencyList() {
  return CURRENCIES;
}

export function computeRates(
  baseCurrency: string,
  dataSource: 'mock' | 'custom',
  customRates: Record<string, number>,
): CurrencyRate[] {
  if (dataSource === 'custom') {
    const baseToUSD = customRates[baseCurrency] ?? 1;
    return CURRENCIES
      .filter((c) => c.code !== baseCurrency)
      .map((currency) => {
        const targetToUSD = customRates[currency.code] ?? 1;
        const currentRate = targetToUSD / baseToUSD;
        const mockRates = getRatesForBase(baseCurrency);
        const mockRate = mockRates.find((r) => r.currency.code === currency.code);
        const history = mockRate
          ? mockRate.history.map((h) => ({ ...h, rate: currentRate * (0.95 + Math.random() * 0.1) }))
          : [];
        const changePercent = mockRate?.changePercent ?? 0;

        return {
          currency,
          currentRate: Number(currentRate.toFixed(6)),
          history,
          changePercent,
        };
      });
  }
  return getRatesForBase(baseCurrency);
}
