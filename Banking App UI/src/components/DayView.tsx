import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Transaction } from "../types";
import { useState } from "react";
import { SwipeableTransaction } from "./SwipeableTransaction";

interface DayViewProps {
  date: number;
  transactions: Transaction[];
  onAddTransaction: () => void;
  onPrevDay: () => void;
  onNextDay: () => void;
  onViewModeChange: (mode: "month" | "week" | "day") => void;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transactionId: number) => void;
}

export function DayView({
  date,
  transactions,
  onAddTransaction,
  onPrevDay,
  onNextDay,
  onViewModeChange,
  onEdit,
  onDelete,
}: DayViewProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  
  const weekDays = [
    "воскресенье",
    "понедельник",
    "вторник",
    "среда",
    "четверг",
    "пятница",
    "суббота",
  ];
  const dayOfWeek = weekDays[(date + 4) % 7]; // Mock calculation

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = Math.abs(
    transactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0),
  );

  // Group by category
  const categoryTotals = transactions.reduce(
    (acc, t) => {
      if (t.amount < 0) {
        acc[t.category] =
          (acc[t.category] || 0) + Math.abs(t.amount);
      }
      return acc;
    },
    {} as Record<string, number>,
  );

  const topCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const handleEdit = (transaction: Transaction) => {
    setOpenMenuId(null);
    onEdit && onEdit(transaction);
  };

  const handleDelete = (transactionId: number) => {
    setOpenMenuId(null);
    onDelete && onDelete(transactionId);
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="border-b border-gray-100 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={onPrevDay}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <ChevronLeft
                size={20}
                className="text-gray-700"
              />
            </button>
            <span className="text-gray-900">
              {date} ноября 2025
            </span>
            <button
              onClick={onNextDay}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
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
            className="flex flex-col items-center gap-1.5 group opacity-50 hover:opacity-70 transition-opacity"
          >
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center transition-colors group-hover:bg-gray-150">
              <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-gray-500 rounded-sm"
                  />
                ))}
              </div>
            </div>
            <span className="text-xs text-gray-600">Месяц</span>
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
            className="flex flex-col items-center gap-1.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00A86B] flex items-center justify-center transition-all group-hover:bg-[#009060]">
              <div className="w-3 h-4 bg-white rounded-sm" />
            </div>
            <span className="text-xs text-[#00A86B]">День</span>
          </button>
        </div>
      </div>

      {/* Day title */}
      <div className="px-4 py-6 border-b border-gray-100">
        <h1 className="text-3xl text-gray-900 mb-2">
          {date} ноября, {dayOfWeek}
        </h1>
        <p className="text-sm text-gray-500">
          {transactions.length}{" "}
          {transactions.length === 1
            ? "операция"
            : transactions.length < 5
              ? "операции"
              : "операций"}
        </p>
      </div>

      {/* Summary cards */}
      <div className="px-4 py-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-[#00A86B] to-[#00C878] p-4 text-white">
          <div className="text-xs opacity-80 mb-1">Доходы</div>
          <div className="text-2xl">
            +{income.toLocaleString("ru-RU")} ₽
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-[#F95E5A] to-[#FF7875] p-4 text-white">
          <div className="text-xs opacity-80 mb-1">Расходы</div>
          <div className="text-2xl">
            −{expense.toLocaleString("ru-RU")} ₽
          </div>
        </div>
      </div>

      {/* Top categories */}
      {topCategories.length > 0 && (
        <div className="px-4 pb-6">
          <h3 className="text-gray-900 mb-3">Топ категорий</h3>
          <div className="space-y-2">
            {topCategories.map(([category, amount], index) => {
              const percentage = (amount / expense) * 100;
              return (
                <div
                  key={category}
                  className="rounded-xl bg-gray-50 p-3"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">
                        {category === "shopping"
                          ? "💳"
                          : category === "home"
                            ? "🏠"
                            : category === "groceries"
                              ? "🛒"
                              : category === "transport"
                                ? "🚕"
                                : "💸"}
                      </span>
                      <span className="text-gray-900">
                        {category === "shopping"
                          ? "Покупки"
                          : category === "home"
                            ? "Дом и быт"
                            : category === "groceries"
                              ? "Продукты"
                              : category === "transport"
                                ? "Транспорт"
                                : category}
                      </span>
                    </div>
                    <span className="text-gray-900">
                      {amount.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#00A86B] rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* All transactions */}
      <div className="px-4 pb-6">
        <h3 className="text-gray-900 mb-3">Все операции</h3>
        {transactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">💸</span>
            </div>
            <p className="text-gray-400 mb-1">Нет операций</p>
            <p className="text-xs text-gray-400">
              Нажмите на кнопку "+" чтобы добавить
            </p>
          </div>
        ) : (
          <>
            {/* Backdrop for closing menu */}
            {openMenuId !== null && (
              <div 
                className="fixed inset-0 z-[5]" 
                onClick={() => setOpenMenuId(null)}
              />
            )}
            <div className="space-y-2">
              {transactions.map((transaction) => (
                <SwipeableTransaction
                  key={transaction.id}
                  transaction={transaction}
                  openMenuId={openMenuId}
                  setOpenMenuId={setOpenMenuId}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}