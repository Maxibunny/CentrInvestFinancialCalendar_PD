import { useState, useEffect, useRef } from "react";
import { X, ChevronDown, CalendarDays } from "lucide-react";
import { Transaction } from "../types";
import { Switch } from "./ui/switch";

interface EditTransactionProps {
  transaction: Transaction | null;
  mode: "add" | "edit";
  onSave: (
    transaction: Omit<Transaction, "id"> | Transaction,
  ) => void;
  onCancel: () => void;
}

const categories = [
  { icon: "💳", name: "Покупки", value: "shopping" },
  { icon: "🏠", name: "Дом и быт", value: "home" },
  { icon: "💸", name: "Переводы", value: "transfer" },
  { icon: "🛒", name: "Продукты", value: "groceries" },
  { icon: "🚕", name: "Транспорт", value: "transport" },
  { icon: "🎬", name: "Развлечения", value: "entertainment" },
  { icon: "💼", name: "Работа", value: "work" },
  { icon: "🏥", name: "Здоровье", value: "health" },
];

export function EditTransaction({
  transaction,
  mode,
  onSave,
  onCancel,
}: EditTransactionProps) {
  const [category, setCategory] = useState(
    transaction?.category || "shopping",
  );
  const [title, setTitle] = useState(transaction?.title || "");
  const [amount, setAmount] = useState(
    Math.abs(transaction?.amount || 0).toString(),
  );
  const [isIncome, setIsIncome] = useState(
    (transaction?.amount || 0) >= 0,
  );
  const [isRecurring, setIsRecurring] = useState(
    transaction?.isRecurring || false,
  );
  const [recurringDays, setRecurringDays] = useState(
    transaction?.recurringInterval?.toString() || "30"
  );
  const [recurringUnit, setRecurringUnit] = useState<'days' | 'weeks' | 'months'>(
    transaction?.recurringUnit || "days"
  );
  const [recurringTime, setRecurringTime] = useState(
    transaction?.recurringTime || "12:00"
  );
  const [showCategoryDropdown, setShowCategoryDropdown] =
    useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  const selectedCategory =
    categories.find((c) => c.value === category) ||
    categories[0];

  useEffect(() => {
    setTimeout(() => titleInputRef.current?.focus(), 100);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!showCategoryDropdown) return;
      const target = e.target as HTMLElement;
      if (!target.closest(".category-dropdown-container"))
        setShowCategoryDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
  }, [showCategoryDropdown]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) =>
      e.key === "Escape" && onCancel();
    document.addEventListener("keydown", handleEscape);
    return () =>
      document.removeEventListener("keydown", handleEscape);
  }, [onCancel]);

  const handleSave = () => {
    const numAmount = parseFloat(amount) || 0;
    const finalAmount = isIncome ? numAmount : -numAmount;

    if (mode === "edit" && transaction) {
      onSave({
        ...transaction,
        category,
        title,
        amount: finalAmount,
        isRecurring,
        recurringInterval: isRecurring ? parseInt(recurringDays) : undefined,
        recurringUnit: isRecurring ? recurringUnit : undefined,
        recurringTime: isRecurring ? recurringTime : undefined,
      });
    } else {
      onSave({
        icon: selectedCategory.icon,
        category,
        title,
        amount: finalAmount,
        isRecurring,
        recurringInterval: isRecurring ? parseInt(recurringDays) : undefined,
        recurringUnit: isRecurring ? recurringUnit : undefined,
        recurringTime: isRecurring ? recurringTime : undefined,
      });
    }
  };

  return (
    <>
      {/* Overlay (ниже модалки по z-index) */}
      <div
        className="absolute inset-0 bg-black/30 z-[1000] animate-fade-in"
        onClick={onCancel}
      />

      {/* Modal: полноэкранная колонка со скроллом в середине */}
      <div className="absolute inset-0 bg-white z-[1001] animate-slide-up-full flex flex-col h-full">
        {/* Header */}
        <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <button
            onClick={onCancel}
            className="p-2 -ml-2 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-700" />
          </button>
          <h1 className="text-gray-900">
            {mode === "add"
              ? "Новая операция"
              : "Редактировать операцию"}
          </h1>
          <div className="w-10" />
        </div>

        {/* Scrollable content */}
        <div className="px-6 py-6 space-y-6 overflow-y-auto scrollbar-thin scrollable flex-1">
          {/* Category */}
          <div className="category-dropdown-container">
            <label className="block text-sm text-gray-600 mb-2">
              Категория
            </label>
            <button
              onClick={() =>
                setShowCategoryDropdown(!showCategoryDropdown)
              }
              className="w-full flex items-center justify-between px-4 py-3 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {selectedCategory.icon}
                </span>
                <span className="text-gray-900">
                  {selectedCategory.name}
                </span>
              </div>
              <ChevronDown
                size={20}
                className={`text-gray-400 transition-transform ${showCategoryDropdown ? "rotate-180" : ""}`}
              />
            </button>

            {showCategoryDropdown && (
              <div className="mt-2 border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-lg animate-dropdown">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => {
                      setCategory(cat.value);
                      setShowCategoryDropdown(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 ${
                      cat.value === category
                        ? "bg-[#00A86B]/5"
                        : ""
                    }`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-gray-900">
                      {cat.name}
                    </span>
                    {cat.value === category && (
                      <span className="ml-auto text-[#00A86B]">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Описание
            </label>
            <input
              ref={titleInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Покупка кофе"
              className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Сумма
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                min="0"
                step="0.01"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <div className="flex border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsIncome(false)}
                  className={`px-5 py-3 transition-all ${!isIncome ? "bg-[#00A86B] text-white shadow-sm" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                  aria-label="Расход"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => setIsIncome(true)}
                  className={`px-5 py-3 transition-all border-l border-gray-200 ${isIncome ? "bg-[#00A86B] text-white shadow-sm" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                  aria-label="Доход"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Recurring toggle */}
          <div>
            <div className="flex items-center justify-between px-4 py-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">🔁</span>
                <span className="text-gray-900">
                  Регулярный платёж
                </span>
              </div>
              <Switch
                checked={isRecurring}
                onCheckedChange={setIsRecurring}
              />
            </div>

            {isRecurring && (
              <div className="mt-3 px-4 py-4 bg-gray-50 rounded-2xl space-y-3 animate-dropdown">
                <label className="block text-sm text-gray-600">
                  Повторять каждые
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={recurringDays}
                    onChange={(e) =>
                      setRecurringDays(e.target.value)
                    }
                    min="1"
                    placeholder="30"
                    className="w-20 px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <select
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent bg-white"
                    value={recurringUnit}
                    onChange={(e) => setRecurringUnit(e.target.value as 'days' | 'weeks' | 'months')}
                  >
                    <option value="days">дней</option>
                    <option value="weeks">недель</option>
                    <option value="months">месяцев</option>
                  </select>
                </div>
                <label className="block text-sm text-gray-600 mt-3">
                  Время списания
                </label>
                <input
                  type="time"
                  value={recurringTime}
                  onChange={(e) => setRecurringTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-transparent bg-white"
                />
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <CalendarDays size={14} />
                  <span>
                    Следующий платёж:{" "}
                    {new Date(
                      Date.now() +
                        parseInt(recurringDays || "30") *
                          24 *
                          60 *
                          60 *
                          1000,
                    ).toLocaleDateString("ru-RU")} в {recurringTime}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer (фикс снизу, без absolute) */}
        <div className="px-6 py-6 bg-white border-t border-gray-100 space-y-3 shrink-0">
          <button
            onClick={handleSave}
            disabled={!title || !amount}
            className="w-full px-6 py-4 bg-[#00A86B] text-white rounded-2xl hover:bg-[#009060] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Сохранить
          </button>
          <button
            onClick={onCancel}
            className="w-full px-6 py-4 bg-transparent text-gray-600 rounded-2xl hover:bg-gray-50 transition-colors"
          >
            Отмена
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slide-up-full {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        @keyframes dropdown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-slide-up-full {
          animation: slide-up-full 0.3s ease-out;
        }
        .animate-dropdown {
          animation: dropdown 0.2s ease-out;
        }
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #e6e6e6 transparent;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: #e6e6e6;
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: #d0d0d0;
        }
        .scrollable {
          -webkit-overflow-scrolling: touch;
        }
      `}</style>
    </>
  );
}