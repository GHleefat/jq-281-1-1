export function formatCurrency(amount: number, symbol: string, decimals = 2): string {
  const formatted = amount.toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${symbol} ${formatted}`;
}

export function formatRate(rate: number): string {
  if (rate >= 100) {
    return rate.toFixed(2);
  }
  if (rate >= 1) {
    return rate.toFixed(4);
  }
  return rate.toFixed(6);
}

export function formatPercent(percent: number): string {
  const sign = percent > 0 ? '+' : '';
  return `${sign}${percent.toFixed(2)}%`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString('zh-CN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}
