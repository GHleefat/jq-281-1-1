import { useMemo } from 'react';
import { ResultCard } from './ResultCard';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { computeRates } from '@/utils/currency';

export function ResultList() {
  const { baseCurrency, amount, settings } = useCurrencyStore();

  const rates = useMemo(
    () => computeRates(baseCurrency, settings.dataSource, settings.customRates),
    [baseCurrency, settings.dataSource, settings.customRates],
  );

  return (
    <div className="px-4 sm:px-6 pb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-slate-400">换算结果</h2>
        <span className="text-xs text-slate-500">共 {rates.length} 种货币</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rates.map((rate, index) => (
          <ResultCard key={rate.currency.code} rate={rate} amount={amount} index={index} />
        ))}
      </div>
    </div>
  );
}
