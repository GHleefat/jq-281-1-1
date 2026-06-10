import { create } from 'zustand';
import type { AppState, UserSettings } from '@/types';
import { useEffect } from 'react';

const DEFAULT_SETTINGS: UserSettings = {
  baseCurrency: 'CNY',
  dataSource: 'mock',
  customRates: {},
};

const STORAGE_KEY = 'currency-converter-settings';

function loadSettings(): UserSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_SETTINGS;
}

export const useCurrencyStore = create<AppState>((set, get) => {
  const initialSettings = typeof window !== 'undefined' ? loadSettings() : DEFAULT_SETTINGS;

  return {
    baseCurrency: initialSettings.baseCurrency,
    amount: 1000,
    settings: initialSettings,
    setBaseCurrency: (code: string) => {
      const newSettings = { ...get().settings, baseCurrency: code };
      set({ baseCurrency: code, settings: newSettings });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    },
    setAmount: (amount: number) => set({ amount }),
    setCustomRate: (currencyCode: string, rate: number) => {
      const newRates = { ...get().settings.customRates, [currencyCode]: rate };
      const newSettings = { ...get().settings, customRates: newRates };
      set({ settings: newSettings });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    },
    setDataSource: (source: 'mock' | 'custom') => {
      const newSettings = { ...get().settings, dataSource: source };
      set({ settings: newSettings });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    },
    resetSettings: () => {
      set({
        baseCurrency: DEFAULT_SETTINGS.baseCurrency,
        settings: DEFAULT_SETTINGS,
      });
      localStorage.removeItem(STORAGE_KEY);
    },
  };
});

export function usePersistSync() {
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newSettings = JSON.parse(e.newValue);
          useCurrencyStore.setState({
            baseCurrency: newSettings.baseCurrency,
            settings: newSettings,
          });
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);
}
