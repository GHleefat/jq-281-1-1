import { Settings, Globe2 } from 'lucide-react';

interface HeaderProps {
  onOpenSettings: () => void;
}

export function Header({ onOpenSettings }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-6 px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
          <Globe2 className="w-6 h-6 text-slate-900" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            汇率换算器
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            实时换算 · 走势一目了然
          </p>
        </div>
      </div>
      <button
        onClick={onOpenSettings}
        className="w-10 h-10 rounded-xl bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 text-slate-300 hover:bg-slate-700/60 hover:text-white transition-all duration-200 flex items-center justify-center"
        aria-label="打开设置"
      >
        <Settings className="w-5 h-5" />
      </button>
    </header>
  );
}
