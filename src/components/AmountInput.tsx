import { useCurrencyStore } from '@/store/useCurrencyStore';
import { getCurrencyByCode } from '@/data/mockRates';
import { formatNumber } from '@/utils/format';
import { useEffect, useState } from 'react';

export function AmountInput() {
  const { amount, setAmount, baseCurrency } = useCurrencyStore();
  const [displayAmount, setDisplayAmount] = useState(formatNumber(amount));
  const selected = getCurrencyByCode(baseCurrency);

  useEffect(() => {
    setDisplayAmount(formatNumber(amount));
  }, [amount]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^\d.]/g, '');
    setDisplayAmount(value);
    const num = parseFloat(value);
    if (!isNaN(num)) {
      setAmount(num);
    } else if (value === '') {
      setAmount(0);
    }
  };

  const handleBlur = () => {
    setDisplayAmount(formatNumber(amount));
  };

  const handleQuickAmount = (val: number) => {
    setAmount(val);
  };

  return (
    <div className="flex-1">
      <label className="block text-xs text-slate-400 mb-2">换算金额</label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
          {selected?.symbol}
        </span>
        <input
          type="text"
          value={displayAmount}
          onChange={handleChange}
          onBlur={handleBlur}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 text-white text-xl font-bold placeholder-sans focus:outline-none focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 transition-all"
          placeholder="0.00"
          inputMode="decimal"
        />
      </div>
      <div className="flex gap-2 mt-2">
        {[100, 500, 1000, 5000, 10000].map((val) => (
          <button
            key={val}
            onClick={() => handleQuickAmount(val)}
            className="px-3 py-1 rounded-lg bg-slate-800/40 border border-slate-700/30 text-xs text-slate-300 hover:bg-slate-700/60 hover:text-white transition-colors"
          >
            {val.toLocaleString()}
          </button>
        ))}
      </div>
    </div>
  );
}
