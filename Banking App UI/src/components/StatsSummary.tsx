import React, { useMemo, useState } from 'react';
import { DonutChart } from './DonutChart';
import { Transaction } from '../types';
import { PeriodMode, Range, categoryTotals, totalExpense, totalIncome } from '../analytics';


const COLORS = ['#00A86B','#FFB020','#F95E5A','#6C5CE7','#22A7F0','#9C27B0','#607D8B','#FFC107'];

interface Props {
  transactions: Transaction[];
  range: Range;                         // приходит от календаря (видимая дата)
  categoriesCatalog: { value: string; name: string; icon: string }[];
}

export const StatsSummary: React.FC<Props> = ({ transactions, range, categoriesCatalog }) => {
  const [period, setPeriod] = useState<PeriodMode>('months');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const totals = useMemo(
    () => categoryTotals(transactions, range, categoriesCatalog),
    [transactions, range, categoriesCatalog]
  );
  const donutData = totals.map((t, i) => ({
    id: t.category,
    label: t.title,
    value: Math.abs(t.amount),
    color: COLORS[i % COLORS.length]
  }));
  const income = useMemo(() => totalIncome(transactions, range), [transactions, range]);
  const expense = useMemo(() => totalExpense(transactions, range), [transactions, range]);

  const filtered = useMemo(() => {
    // Always show all transactions in range, filtered by categories if selected
    const inRange = transactions.filter(t =>
      new Date(t.date ?? Date.now()).getTime() >= range.start.getTime() &&
      new Date(t.date ?? Date.now()).getTime() <= range.end.getTime()
    );
    
    if (selectedCategories.length === 0) {
      // Return all transactions sorted by date
      return inRange.sort((a,b) => +new Date(b.date) - +new Date(a.date));
    }
    
    // Return filtered by selected categories
    return inRange.filter(t => selectedCategories.includes(t.category))
      .sort((a,b) => +new Date(b.date) - +new Date(a.date));
  }, [transactions, selectedCategories, range]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };

  return (
    <section className="mt-4">
      {/* суммы */}
      <div className="px-4 mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Доходы</div>
          <div className="text-2xl text-emerald-600 font-semibold">{income.toLocaleString('ru-RU')} ₽</div>
        </div>
        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Расходы</div>
          <div className="text-2xl text-rose-600 font-semibold">−{expense.toLocaleString('ru-RU')} ₽</div>
        </div>
      </div>

      {/* донат по категориям */}
      <div className="mt-6 flex flex-col items-center">
        <DonutChart
          data={donutData}
          onSelect={(id)=> toggleCategory(id)}
          selectedId={selectedCategories}
        />
        {/* легенда-чипы */}
        <div className="flex flex-wrap gap-8 mt-4 justify-center">
          {totals.map((t,i)=>(
            <button
              key={t.category}
              onClick={()=> toggleCategory(t.category)}
              className={`flex items-center gap-2 text-sm ${selectedCategories.includes(t.category)?'opacity-100':'opacity-80'}`}
            >
              <span className="text-xl">{t.icon}</span>
              <span className="px-2 py-1 rounded-full" style={{backgroundColor: `${COLORS[i%COLORS.length]}20`}}>
                {t.title} {Math.abs(t.amount).toLocaleString('ru-RU')} ₽
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* список операций */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold">
            {selectedCategories.length > 0 
              ? `Детализация: ${selectedCategories.map(c => categoriesCatalog.find(cat => cat.value === c)?.name).join(', ')}` 
              : 'Все операции'}
          </h4>
          {selectedCategories.length > 0 && (
            <button className="text-sm text-gray-500" onClick={()=>setSelectedCategories([])}>Сбросить</button>
          )}
        </div>
        <div className="space-y-2">
          {filtered.map(op=>(
            <div key={op.id} className="flex items-center justify-between p-3 rounded-xl bg-white border border-gray-100">
              <div className="flex items-center gap-3">
                <span className="text-xl">{categoriesCatalog.find(c=>c.value===op.category)?.icon ?? '💠'}</span>
                <div className="flex flex-col">
                  <span className="font-medium">{op.title}</span>
                  <span className="text-xs text-gray-500">{new Date(op.date ?? Date.now()).toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
              <div className={`font-semibold ${op.amount<0?'text-rose-600':'text-emerald-600'}`}>
                {op.amount<0?'−':''}{Math.abs(op.amount).toLocaleString('ru-RU')} ₽
              </div>
            </div>
          ))}
          {filtered.length===0 && (
            <div className="text-sm text-gray-500 py-10 text-center">Нет операций в выбранном периоде</div>
          )}
        </div>
      </div>
    </section>
  );
};