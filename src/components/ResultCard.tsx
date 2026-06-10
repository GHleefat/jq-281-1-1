import { MiniChart } from './MiniChart';
import type { CurrencyRate } from '@/types';
import { formatCurrency, formatRate, formatPercent } from '@/utils/format';
import { convertAmount } from '@/utils/currency';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResultCardProps {
  rate: CurrencyRate;
  amount: number;
  index: number;
}

export function ResultCard({ rate, amount, index }: ResultCardProps) {
  const converted = convertAmount(amount, rate.currentRate);
  const isUp = rate.changePercent >= 0;

  return (
    <div
      className={cn(
        'relative group rounded-2xl p-5',
        'bg-slate-800/40 backdrop-blur-sm border border-slate-700/40',
        'hover:bg-slate-800/60 hover:border-slate-600/50 hover:shadow-xl hover:shadow-black/20',
        'transition-all duration-300 ease-out',
        'hover:-translate-y-1',
      )}
      style={{
        animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`,
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{rate.currency.flag}</span>
          <div>
            <div className="text-sm font-semibold text-white">{rate.currency.code}</div>
            <div className="text-xs text-slate-400">{rate.currency.name}</div>
          </div>
        </div>
        <div
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium',
            isUp
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-red-500/10 text-red-400',
          )}
        >
          {isUp ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{formatPercent(rate.changePercent)}</span>
        </div>
      </div>

      <div className="mb-3">
        <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {formatCurrency(converted, rate.currency.symbol, rate.currency.code === 'JPY' || rate.currency.code === 'KRW' ? 0 : 2)}
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs text-slate-500 mb-1">当前汇率</div>
          <div className="text-sm text-slate-300 font-mono">
            1 {rate.currency.symbol} = {formatRate(1 / rate.currentRate)}
          </div>
        </div>
        <MiniChart data={rate.history} isUp={isUp} />
      </div>
    </div>
  );
}
