import { useState } from 'react';
import { Header } from '@/components/Header';
import { CurrencySelector } from '@/components/CurrencySelector';
import { AmountInput } from '@/components/AmountInput';
import { ResultList } from '@/components/ResultList';
import { SettingsPanel } from '@/components/SettingsPanel';
import { ArrowRightLeft } from 'lucide-react';

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Header onOpenSettings={() => setIsSettingsOpen(true)} />

        <main className="px-4 sm:px-6 pb-8">
          <div className="rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/40 p-5 sm:p-8 mb-8 shadow-2xl shadow-black/20">
            <div className="flex items-center gap-2 mb-6">
              <ArrowRightLeft className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-slate-300">选择基础货币并输入金额</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-end">
              <CurrencySelector />
              <AmountInput />
            </div>
          </div>

          <ResultList />
        </main>

        <footer className="px-4 sm:px-6 pb-8 text-center">
          <p className="text-xs text-slate-500">
            数据仅供参考 · 设置自动保存在本地
          </p>
        </footer>
      </div>

      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}
