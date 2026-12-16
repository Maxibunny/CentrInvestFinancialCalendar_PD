import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { Transaction } from '../types';
import { StatsSummary } from './StatsSummary';
import { CATEGORY_CATALOG } from './CategoryCatalog';
import { useState } from 'react';
import { PeriodSelector } from './PeriodSelector';

interface DayData {
  date: number;
  total: number;
  hasCard: boolean;
  hasRecurring: boolean;
}

interface CalendarGridProps {
  onDayClick: (day: number) => void;
  selectedDay: number | null;
  onAddTransaction: () => void;
  transactions: Transaction[];
  onViewModeChange: (mode: 'month' | 'week' | 'day') => void;
}

export function CalendarGrid({
  onDayClick,
  selectedDay,
  onAddTransaction,
  transactions,
  onViewModeChange,
}: CalendarGridProps) {
  const [showPeriodSelector, setShowPeriodSelector] = useState(false);
  const [periodStart, setPeriodStart] = useState(new Date(2025, 10, 1));
  const [periodEnd, setPeriodEnd] = useState(new Date(2025, 10, 30));

  // Mock data для календаря
  const daysInMonth = 30;
  const days: DayData[] = Array.from(
    { length: daysInMonth },
    (_, i) => ({
      date: i + 1,
      total: Math.floor(Math.random() * 2000) - 1000,
      hasCard: Math.random() > 0.5,
      hasRecurring: Math.random() > 0.7,
    }),
  );

  const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  const handlePeriodSelect = (start: Date, end: Date) => {
    setPeriodStart(start);
    setPeriodEnd(end);
  };

  const formatPeriod = () => {
    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    return `${monthNames[periodStart.getMonth()]} ${periodStart.getFullYear()}`;
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="border-b border-gray-100 px-4 py-4 sticky top-0 bg-white z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <ChevronLeft
                size={20}
                className="text-gray-700"
              />
            </button>
            <button
              onClick={() => setShowPeriodSelector(true)}
              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <span className="text-gray-900">{formatPeriod()}</span>
              <CalendarIcon size={16} className="text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <ChevronRight
                size={20}
                className="text-gray-700"
              />
            </button>
          </div>
          <button
            onClick={onAddTransaction}
            className="w-10 h-10 bg-[#00A86B] rounded-xl hover:bg-[#009060] transition-all hover:scale-105 flex items-center justify-center shadow-sm"
            aria-label="Добавить операцию"
          >
            <Plus
              size={20}
              className="text-white"
              strokeWidth={2.5}
            />
          </button>
        </div>

        {/* View tabs */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => onViewModeChange("month")}
            className="flex flex-col items-center gap-1.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00A86B] flex items-center justify-center transition-all group-hover:bg-[#009060]">
              <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-white rounded-sm"
                  />
                ))}
              </div>
            </div>
            <span className="text-xs text-[#00A86B]">
              Месяц
            </span>
          </button>
          <button
            onClick={() => onViewModeChange("week")}
            className="flex flex-col items-center gap-1.5 group opacity-50 hover:opacity-70 transition-opacity"
          >
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center transition-colors group-hover:bg-gray-150">
              <div className="w-4 h-3 flex gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 h-full bg-gray-500 rounded-sm"
                  />
                ))}
              </div>
            </div>
            <span className="text-xs text-gray-600">
              Неделя
            </span>
          </button>
          <button
            onClick={() => onViewModeChange("day")}
            className="flex flex-col items-center gap-1.5 group opacity-50 hover:opacity-70 transition-opacity"
          >
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center transition-colors group-hover:bg-gray-150">
              <div className="w-3 h-4 bg-gray-500 rounded-sm" />
            </div>
            <span className="text-xs text-gray-600">День</span>
          </button>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="px-4 py-4">
        {/* Week days */}
        <div className="grid grid-cols-7 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-xs text-gray-500 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {/* Empty cells for alignment (starting from Saturday - day 1) */}
          {[...Array(5)].map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {days.map((day) => (
            <button
              key={day.date}
              onClick={() => onDayClick(day.date)}
              className={`
                aspect-square border border-gray-100 rounded-xl p-2 
                flex flex-col items-center justify-between
                hover:bg-gray-50 transition-all min-h-0
                ${selectedDay === day.date ? "bg-[#00A86B] bg-opacity-5 border-[#00A86B]" : ""}
              `}
            >
              <span
                className={`text-sm ${selectedDay === day.date ? "text-[#00A86B]" : "text-gray-900"}`}
              >
                {day.date}
              </span>
              <div className="flex gap-0.5 mt-auto">
                {day.hasCard && (
                  <span className="text-[10px]">💳</span>
                )}
                {day.hasRecurring && (
                  <span className="text-[10px]">🔁</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Category statistics with chart */}
      <StatsSummary
        transactions={transactions}
        range={{
          start: periodStart,
          end: periodEnd,
        }}
        categoriesCatalog={CATEGORY_CATALOG}
      />

      {/* Period selector */}
      {showPeriodSelector && (
        <PeriodSelector
          onClose={() => setShowPeriodSelector(false)}
          onPeriodSelect={handlePeriodSelect}
          initialStart={periodStart}
          initialEnd={periodEnd}
        />
      )}
    </div>
  );
}