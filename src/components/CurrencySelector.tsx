import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { CURRENCIES } from '@/data/mockRates';
import { getCurrencyByCode } from '@/data/mockRates';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { cn } from '@/lib/utils';

export function CurrencySelector() {
  const { baseCurrency, setBaseCurrency } = useCurrencyStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selected = getCurrencyByCode(baseCurrency);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
      onClick={() => setIsOpen(!isOpen)}
      className={cn(
        'flex items-center gap-2 px-4 py-3 rounded-xl',
        'bg-slate-800/60 backdrop-blur-sm border',
        'border-slate-700/50 text-white',
        'hover:bg-slate-700/60 transition-all duration-200',
        'min-w-[140px] justify-between',
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-xl">{selected?.flag}</span>
        <div className="text-left">
          <div className="text-sm font-semibold">{selected?.code}</div>
          <div className="text-xs text-slate-400">{selected?.name}</div>
        </div>
      </div>
      <ChevronDown
        className={cn(
          'w-4 h-4 text-slate-400 transition-transform duration-200',
          isOpen && 'rotate-180',
        )}
      />
    </button>

      {isOpen && (
        <div
          className={cn(
            'absolute top-full left-0 mt-2 w-full min-w-[200px max-h-64 overflow-y-auto',
            'bg-slate-800/95 backdrop-blur-md border border-slate-700/50 rounded-xl',
            'shadow-2xl shadow-black/40 z-50',
            'animate-in fade-in slide-in-from-top-2 duration-200',
          )}
        >
          {CURRENCIES.map((currency) => (
            <button
              key={currency.code}
              onClick={() => {
                setBaseCurrency(currency.code);
                setIsOpen(false);
              }}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 text-left',
                'hover:bg-slate-700/60 transition-colors',
                currency.code === baseCurrency && 'bg-amber-500/10',
              )}
            >
              <span className="text-xl">{currency.flag}</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{currency.code}</div>
                <div className="text-xs text-slate-400">{currency.name}</div>
              </div>
              {currency.code === baseCurrency && (
                <Check className="w-4 h-4 text-amber-400" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
