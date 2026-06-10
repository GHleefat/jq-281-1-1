import type { Currency, CurrencyRate, RatePoint } from '@/types';

export const CURRENCIES: Currency[] = [
  { code: 'CNY', name: '人民币', symbol: '¥', flag: '🇨🇳' },
  { code: 'USD', name: '美元', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: '欧元', symbol: '€', flag: '🇪🇺' },
  { code: 'JPY', name: '日元', symbol: '¥', flag: '🇯🇵' },
  { code: 'GBP', name: '英镑', symbol: '£', flag: '🇬🇧' },
  { code: 'HKD', name: '港币', symbol: 'HK$', flag: '🇭🇰' },
  { code: 'KRW', name: '韩元', symbol: '₩', flag: '🇰🇷' },
  { code: 'SGD', name: '新加坡元', symbol: 'S$', flag: '🇸🇬' },
  { code: 'AUD', name: '澳元', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CAD', name: '加元', symbol: 'C$', flag: '🇨🇦' },
  { code: 'CHF', name: '瑞士法郎', symbol: 'CHF', flag: '🇨🇭' },
  { code: 'THB', name: '泰铢', symbol: '฿', flag: '🇹🇭' },
];

function generateDateRange(days: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

function generateHistory(baseRate: number, volatility: number, days: number): RatePoint[] {
  const dates = generateDateRange(days);
  const history: RatePoint[] = [];
  let rate = baseRate * (1 + (Math.random() - 0.5) * volatility * 0.5);

  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.48) * volatility * baseRate;
    rate = Math.max(0.0001, rate + change);
    history.push({
      date: dates[i],
      rate: Number(rate.toFixed(6)),
    });
  }
  return history;
}

const BASE_RATES_TO_USD: Record<string, number> = {
  CNY: 7.2450,
  EUR: 0.9234,
  JPY: 149.85,
  GBP: 0.7912,
  HKD: 7.8123,
  KRW: 1328.50,
  SGD: 1.3456,
  AUD: 1.5234,
  CAD: 1.3612,
  CHF: 0.8823,
  THB: 35.67,
  USD: 1.0,
};

export function getRatesForBase(baseCode: string): CurrencyRate[] {
  const baseToUSD = BASE_RATES_TO_USD[baseCode] ?? 1;
  const dates = generateDateRange(7);

  return CURRENCIES
    .filter((c) => c.code !== baseCode)
    .map((currency) => {
      const targetToUSD = BASE_RATES_TO_USD[currency.code] ?? 1;
      const currentRate = targetToUSD / baseToUSD;
      const volatility = currentRate * 0.015;

      const historyBase = generateHistory(currentRate, volatility, 7);
      const firstRate = historyBase[0].rate;
      const lastRate = historyBase[historyBase.length - 1].rate;
      const changePercent = ((lastRate - firstRate) / firstRate) * 100;

      return {
        currency,
        currentRate: Number(lastRate.toFixed(6)),
        history: historyBase.map((h, i) => ({ ...h, date: dates[i] })),
        changePercent: Number(changePercent.toFixed(2)),
      };
    });
}

export function getCurrencyByCode(code: string): Currency | undefined {
  return CURRENCIES.find((c) => c.code === code);
}
