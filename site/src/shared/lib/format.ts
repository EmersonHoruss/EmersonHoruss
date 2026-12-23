const numberFormat = new Intl.NumberFormat("en-US");

export const formatNumber = (n: number): string => numberFormat.format(n);

export const formatPercent = (pct: number): string => `${pct.toFixed(1)}%`;
