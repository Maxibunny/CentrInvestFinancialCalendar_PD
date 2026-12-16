// src/analytics.ts
import { Transaction } from './types';

export type PeriodMode = 'days' | 'months' | 'years';

export interface CategoryTotal {
  category: string;   // 'home' | 'shopping' | ...
  title: string;      // 'Дом и быт'
  icon: string;       // '🏠'
  amount: number;     // <0 расход, >0 доход
}

export interface Range {
  start: Date;
  end: Date; // включительно
}

export function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
export function endOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}
export function inRange(d: Date, r: Range) {
  const x = d.getTime();
  return x >= startOfDay(r.start).getTime() && x <= endOfDay(r.end).getTime();
}

export function groupByCategory(items: Transaction[]): Record<string, number> {
  return items.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount;
    return acc;
  }, {});
}

export function aggregateByPeriod(
  all: Transaction[],
  range: Range,
  period: PeriodMode
): { key: string; amount: number }[] {
  const res = new Map<string, number>();
  for (const t of all) {
    const dt = new Date((t as any).date ?? Date.now());
    if (!inRange(dt, range)) continue;

    let key = '';
    if (period === 'days') key = dt.toISOString().slice(0, 10); // YYYY-MM-DD
    if (period === 'months') key = dt.toISOString().slice(0, 7); // YYYY-MM
    if (period === 'years') key = dt.getFullYear().toString();

    res.set(key, (res.get(key) ?? 0) + t.amount);
  }
  return Array.from(res.entries()).map(([key, amount]) => ({ key, amount }));
}

export function categoryTotals(
  all: Transaction[],
  range: Range,
  catalog: { value: string; name: string; icon: string }[]
): CategoryTotal[] {
  const slice = all.filter(t => inRange(new Date((t as any).date ?? Date.now()), range));
  const grouped = groupByCategory(slice);
  return Object.entries(grouped)
    .map(([cat, amount]) => {
      const meta = catalog.find(c => c.value === cat);
      return {
        category: cat,
        title: meta?.name ?? cat,
        icon: meta?.icon ?? '💠',
        amount,
      };
    })
    .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
}

export function totalIncome(all: Transaction[], range: Range) {
  return sumFilter(all, range, x => x > 0);
}
export function totalExpense(all: Transaction[], range: Range) {
  return Math.abs(sumFilter(all, range, x => x < 0));
}
function sumFilter(all: Transaction[], range: Range, pred: (v: number) => boolean) {
  let s = 0;
  for (const t of all) {
    const dt = new Date((t as any).date ?? Date.now());
    if (!inRange(dt, range)) continue;
    if (pred(t.amount)) s += t.amount;
  }
  return s;
}
