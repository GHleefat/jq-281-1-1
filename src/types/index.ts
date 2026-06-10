export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface RatePoint {
  date: string;
  rate: number;
}

export interface CurrencyRate {
  currency: Currency;
  currentRate: number;
  history: RatePoint[];
  changePercent: number;
}

export interface UserSettings {
  baseCurrency: string;
  dataSource: 'mock' | 'custom';
  customRates: Record<string, number>;
}

export interface AppState {
  baseCurrency: string;
  amount: number;
  settings: UserSettings;
  setBaseCurrency: (code: string) => void;
  setAmount: (amount: number) => void;
  setCustomRate: (currencyCode: string, rate: number) => void;
  setDataSource: (source: 'mock' | 'custom') => void;
  resetSettings: () => void;
}
