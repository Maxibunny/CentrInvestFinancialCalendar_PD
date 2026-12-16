import { X } from 'lucide-react';
import { useState } from 'react';

interface PeriodSelectorProps {
  onClose: () => void;
  onPeriodSelect: (start: Date, end: Date) => void;
  initialStart: Date;
  initialEnd: Date;
}

export function PeriodSelector({ onClose, onPeriodSelect, initialStart, initialEnd }: PeriodSelectorProps) {
  const [startDate, setStartDate] = useState(initialStart.toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(initialEnd.toISOString().split('T')[0]);

  const handleApply = () => {
    onPeriodSelect(new Date(startDate), new Date(endDate));
    onClose();
  };

  const handleQuickSelect = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    setStartDate(start.toISOString().split('T')[0]);
    setEndDate(end.toISOString().split('T')[0]);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="text-gray-900">Выбор периода</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Quick select buttons */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 mb-2">Быстрый выбор</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleQuickSelect(7)}
                className="py-2 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm"
              >
                7 дней
              </button>
              <button
                onClick={() => handleQuickSelect(30)}
                className="py-2 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm"
              >
                30 дней
              </button>
              <button
                onClick={() => handleQuickSelect(90)}
                className="py-2 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm"
              >
                90 дней
              </button>
            </div>
          </div>

          {/* Custom date inputs */}
          <div className="space-y-3">
            <p className="text-xs text-gray-500">Или выберите даты</p>
            <div>
              <label className="text-xs text-gray-600 mb-1 block">
                Начало периода
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent"
              />
            </div>
            <div>
              <label className="text-xs text-gray-600 mb-1 block">
                Конец периода
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Apply button */}
          <button
            onClick={handleApply}
            className="w-full py-3 bg-[#00A86B] text-white rounded-xl hover:bg-[#009060] transition-colors"
          >
            Применить
          </button>
        </div>
      </div>
    </div>
  );
}