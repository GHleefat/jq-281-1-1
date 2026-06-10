import { X, Database, RotateCcw, Download } from 'lucide-react';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { CURRENCIES } from '@/data/mockRates';
import { cn } from '@/lib/utils';
import { formatRate } from '@/utils/format';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { settings, setCustomRate, setDataSource, resetSettings } = useCurrencyStore();

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none',
        )}
        onClick={onClose}
      />

      <div
        className={cn(
          'fixed top-0 right-0 h-full w-full max-w-md bg-slate-900/95 backdrop-blur-xl border-l border-slate-700/50 z-50',
          'transform transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
          'flex flex-col',
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-700/50">
          <div>
            <h2 className="text-lg font-semibold text-white">设置</h2>
            <p className="text-xs text-slate-400">自定义汇率和数据源</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:bg-slate-700/60 hover:text-white transition-all flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-medium text-white">数据源</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDataSource('mock')}
                className={cn(
                  'p-3 rounded-xl border text-left transition-all',
                  settings.dataSource === 'mock'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                    : 'bg-slate-800/40 border-slate-700/40 text-slate-300 hover:bg-slate-700/40',
                )}
              >
                <div className="text-sm font-medium">实时汇率</div>
                <div className="text-xs opacity-70 mt-0.5">模拟API数据</div>
              </button>
              <button
                onClick={() => setDataSource('custom')}
                className={cn(
                  'p-3 rounded-xl border text-left transition-all',
                  settings.dataSource === 'custom'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                    : 'bg-slate-800/40 border-slate-700/40 text-slate-300 hover:bg-slate-700/40',
                )}
              >
                <div className="text-sm font-medium">手动设置</div>
                <div className="text-xs opacity-70 mt-0.5">自定义汇率</div>
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-white">汇率设置（对美元 USD）</h3>
              <button
                onClick={() => {
                  const presets: Record<string, number> = {
                    CNY: 7.245,
                    EUR: 0.9234,
                    JPY: 149.85,
                    GBP: 0.7912,
                    HKD: 7.8123,
                    KRW: 1328.5,
                    SGD: 1.3456,
                    AUD: 1.5234,
                    CAD: 1.3612,
                    CHF: 0.8823,
                    THB: 35.67,
                  };
                  Object.entries(presets).forEach(([code, rate]) => {
                    setCustomRate(code, rate);
                  });
                }}
                className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 transition-colors"
              >
                <Download className="w-3 h-3" />
                加载预设
              </button>
            </div>
            <div className="space-y-2">
              {CURRENCIES.map((currency) => (
                <div
                  key={currency.code}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/30"
                >
                  <span className="text-lg">{currency.flag}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white">{currency.code}</div>
                    <div className="text-xs text-slate-500 truncate">{currency.name}</div>
                  </div>
                  <div className="w-32">
                    <input
                      type="number"
                      step="any"
                      value={settings.customRates[currency.code] ?? ''}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!isNaN(val) && val > 0) {
                          setCustomRate(currency.code, val);
                        }
                      }}
                      placeholder={formatRate(
                        settings.dataSource === 'mock' ? 1 : 1,
                      )}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700/40 text-white text-sm font-mono text-right focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all"
                      disabled={settings.dataSource === 'mock'}
                    />
                  </div>
                </div>
              ))}
            </div>
            {settings.dataSource === 'mock' && (
              <p className="text-xs text-slate-500 mt-2">
                提示：切换到"手动设置"模式后可编辑汇率
              </p>
            )}
          </div>
        </div>

        <div className="p-5 border-t border-slate-700/50">
          <button
            onClick={() => {
              resetSettings();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            重置所有设置
          </button>
        </div>
      </div>
    </>
  );
}
