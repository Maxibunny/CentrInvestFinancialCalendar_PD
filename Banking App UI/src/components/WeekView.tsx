import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Transaction } from '../types';

interface WeekDay {
  date: number;
  dayOfWeek: string;
  total: number;
  transactions: Transaction[];
  isToday?: boolean;
}

interface WeekViewProps {
  selectedDay: number | null;
  onDayClick: (day: number) => void;
  onAddTransaction: () => void;
  onViewModeChange: (mode: 'month' | 'week' | 'day') => void;
}

export function WeekView({ selectedDay, onDayClick, onAddTransaction, onViewModeChange }: WeekViewProps) {
  // Mock data - в реальности будет приходить из пропсов
  const weekDays: WeekDay[] = [
    { date: 11, dayOfWeek: 'Пн', total: -450, transactions: [], isToday: false },
    { date: 12, dayOfWeek: 'Вт', total: 2000, transactions: [], isToday: false },
    { date: 13, dayOfWeek: 'Ср', total: -1200, transactions: [], isToday: false },
    { date: 14, dayOfWeek: 'Чт', total: -890, transactions: [], isToday: true },
    { date: 15, dayOfWeek: 'Пт', total: -340, transactions: [], isToday: false },
    { date: 16, dayOfWeek: 'Сб', total: -2100, transactions: [], isToday: false },
    { date: 17, dayOfWeek: 'Вс', total: 500, transactions: [], isToday: false },
  ];

  const currentWeekTotal = weekDays.reduce((sum, day) => sum + day.total, 0);

  return (
    <div className="flex-1 bg-white overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <ChevronLeft size={20} className="text-gray-700" />
            </button>
            <span className="text-gray-900">11-17 ноября 2025</span>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <ChevronRight size={20} className="text-gray-700" />
            </button>
          </div>
          <button 
            onClick={onAddTransaction}
            className="w-10 h-10 bg-[#00A86B] rounded-xl hover:bg-[#009060] transition-all hover:scale-105 flex items-center justify-center shadow-sm"
            aria-label="Добавить операцию"
          >
            <Plus size={20} className="text-white" strokeWidth={2.5} />
          </button>
        </div>

        {/* View tabs */}
        <div className="flex items-center justify-center gap-4">
          <button className="flex flex-col items-center gap-1.5 group opacity-50 hover:opacity-70 transition-opacity" onClick={() => onViewModeChange('month')}>
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center transition-colors group-hover:bg-gray-150">
              <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-gray-500 rounded-sm" />
                ))}
              </div>
            </div>
            <span className="text-xs text-gray-600">Месяц</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 group" onClick={() => onViewModeChange('week')}>
            <div className="w-10 h-10 rounded-xl bg-[#00A86B] flex items-center justify-center transition-all group-hover:bg-[#009060]">
              <div className="w-4 h-3 flex gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-1 h-full bg-white rounded-sm" />
                ))}
              </div>
            </div>
            <span className="text-xs text-[#00A86B]">Неделя</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 group opacity-50 hover:opacity-70 transition-opacity" onClick={() => onViewModeChange('day')}>
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center transition-colors group-hover:bg-gray-150">
              <div className="w-3 h-4 bg-gray-500 rounded-sm" />
            </div>
            <span className="text-xs text-gray-600">День</span>
          </button>
        </div>
      </div>

      {/* Week summary */}
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Итого за неделю:</span>
          <span className={`font-medium ${currentWeekTotal < 0 ? 'text-gray-900' : 'text-[#00A86B]'}`}>
            {currentWeekTotal < 0 ? `−${Math.abs(currentWeekTotal)}` : `+${currentWeekTotal}`} ₽
          </span>
        </div>
      </div>

      {/* Week days grid - 4 top + 3 bottom */}
      <div className="px-4 py-4">
        {/* First row - 4 days */}
        <div className="grid grid-cols-4 gap-2 mb-2">
          {weekDays.slice(0, 4).map((day) => (
            <button
              key={day.date}
              onClick={() => onDayClick(day.date)}
              className={`
                rounded-2xl border-2 p-3 transition-all
                ${selectedDay === day.date 
                  ? 'bg-[#00A86B] bg-opacity-5 border-[#00A86B]' 
                  : day.isToday 
                    ? 'border-gray-300 bg-gray-50'
                    : 'border-gray-100 bg-white hover:bg-gray-50'
                }
              `}
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs text-gray-500">{day.dayOfWeek}</span>
                <span className={`text-2xl ${selectedDay === day.date ? 'text-[#00A86B]' : day.isToday ? 'text-gray-900 font-medium' : 'text-gray-900'}`}>
                  {day.date}
                </span>
                <div className="flex gap-1 flex-wrap justify-center min-h-[20px]">
                  <span className="text-xs">💳</span>
                  <span className="text-xs">🔁</span>
                </div>
                <span className={`text-xs ${day.total < 0 ? 'text-gray-600' : 'text-[#00A86B]'}`}>
                  {day.total < 0 ? `−${Math.abs(day.total)}` : `+${day.total}`}
                </span>
              </div>
            </button>
          ))}
        </div>
        
        {/* Second row - 3 days */}
        <div className="grid grid-cols-3 gap-2">
          {weekDays.slice(4).map((day) => (
            <button
              key={day.date}
              onClick={() => onDayClick(day.date)}
              className={`
                rounded-2xl border-2 p-3 transition-all
                ${selectedDay === day.date 
                  ? 'bg-[#00A86B] bg-opacity-5 border-[#00A86B]' 
                  : day.isToday 
                    ? 'border-gray-300 bg-gray-50'
                    : 'border-gray-100 bg-white hover:bg-gray-50'
                }
              `}
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs text-gray-500">{day.dayOfWeek}</span>
                <span className={`text-2xl ${selectedDay === day.date ? 'text-[#00A86B]' : day.isToday ? 'text-gray-900 font-medium' : 'text-gray-900'}`}>
                  {day.date}
                </span>
                <div className="flex gap-1 flex-wrap justify-center min-h-[20px]">
                  <span className="text-xs">💳</span>
                  <span className="text-xs">🔁</span>
                </div>
                <span className={`text-xs ${day.total < 0 ? 'text-gray-600' : 'text-[#00A86B]'}`}>
                  {day.total < 0 ? `−${Math.abs(day.total)}` : `+${day.total}`}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Transactions list for selected day */}
      {selectedDay && (
        <div className="px-4 py-4">
          <h3 className="text-gray-900 mb-3">{selectedDay} ноября, четверг</h3>
          <div className="space-y-2">
            {/* Mock transactions - в реальности из пропсов */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                  <span className="text-lg">💳</span>
                </div>
                <div>
                  <div className="text-gray-900">Покупка кофе</div>
                  <div className="text-xs text-gray-400">Покупки</div>
                </div>
              </div>
              <span className="text-gray-900">−230 ₽</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}