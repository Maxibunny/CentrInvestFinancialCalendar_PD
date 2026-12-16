import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CalendarGrid } from './components/CalendarGrid';
import { WeekView } from './components/WeekView';
import { DayView } from './components/DayView';
import { DayDetails } from './components/DayDetails';
import { EditTransaction } from './components/EditTransaction';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { Transaction, ViewMode } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'transfers' | 'stats' | 'calendar' | 'profile'>('calendar');
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [editMode, setEditMode] = useState<'add' | 'edit' | null>(null);
  
  // Mock data для всех операций с датами
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, icon: '💳', title: 'Покупка кофе', amount: -230, category: 'shopping', isRecurring: false, date: '2025-11-14' },
    { id: 2, icon: '🏠', title: 'Аренда', amount: -15000, category: 'home', isRecurring: true, date: '2025-11-01', recurringInterval: 1, recurringUnit: 'months', recurringTime: '09:00' },
    { id: 3, icon: '💸', title: 'Зарплата', amount: 80000, category: 'work', isRecurring: true, date: '2025-11-10', recurringInterval: 1, recurringUnit: 'months', recurringTime: '10:00' },
    { id: 4, icon: '🛒', title: 'Продукты', amount: -1450, category: 'groceries', isRecurring: false, date: '2025-11-14' },
    { id: 5, icon: '🚕', title: 'Такси', amount: -380, category: 'transport', isRecurring: false, date: '2025-11-14' },
    { id: 6, icon: '🎬', title: 'Кино', amount: -600, category: 'entertainment', isRecurring: false, date: '2025-11-12' },
    { id: 7, icon: '🏥', title: 'Аптека', amount: -850, category: 'health', isRecurring: false, date: '2025-11-10' },
    { id: 8, icon: '💳', title: 'Онлайн покупки', amount: -2340, category: 'shopping', isRecurring: false, date: '2025-11-08' },
    { id: 9, icon: '🛒', title: 'Супермаркет', amount: -3200, category: 'groceries', isRecurring: false, date: '2025-11-07' },
    { id: 10, icon: '🚕', title: 'Uber', amount: -520, category: 'transport', isRecurring: false, date: '2025-11-15' },
  ]);

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
  };

  const handleCloseDayDetails = () => {
    setSelectedDay(null);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setEditMode('edit');
  };

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    setEditMode('add');
  };

  const handleDeleteTransaction = (transactionId: number) => {
    const transaction = transactions.find(t => t.id === transactionId);
    setTransactions(prev => prev.filter(t => t.id !== transactionId));
    
    if (transaction) {
      toast.success('Операция удалена', {
        description: transaction.title,
        duration: 3000,
      });
    }
  };

  const handleSaveTransaction = (transaction: Omit<Transaction, 'id'> | Transaction) => {
    if (editMode === 'edit' && 'id' in transaction) {
      // Edit existing
      setTransactions(prev => prev.map(t => t.id === transaction.id ? transaction : t));
      toast.success('Операция обновлена', {
        description: transaction.title,
        duration: 2000,
      });
    } else {
      // Add new
      const newId = Math.max(...transactions.map(t => t.id), 0) + 1;
      setTransactions(prev => [...prev, { ...transaction, id: newId } as Transaction]);
      toast.success('Операция добавлена', {
        description: transaction.title,
        duration: 2000,
      });
    }
    setEditingTransaction(null);
    setEditMode(null);
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
    setEditMode(null);
  };

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    // Close day details when switching from day view to other views
    if (viewMode === 'day' && mode !== 'day') {
      setSelectedDay(null);
    }
    // Close day details when switching to day view
    if (mode === 'day') {
      // Keep the selected day for day view
      if (!selectedDay) {
        setSelectedDay(14); // Default day
      }
    }
  };

  // Get transactions for selected day (mock filter)
  const dayTransactions = selectedDay 
    ? transactions.filter(t => {
        const tDate = new Date(t.date || '');
        return tDate.getDate() === selectedDay;
      })
    : [];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* iPhone 15 mockup */}
      <div className="relative w-[390px] h-[844px] bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-900">
        {/* Status bar */}
        <div className="h-12 bg-white flex items-center justify-between px-8 pt-2">
          <span className="text-sm">9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`w-0.5 h-3 bg-gray-900 rounded-full ${i === 3 ? 'opacity-40' : ''}`} />
              ))}
            </div>
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
              <rect x="0.5" y="0.5" width="14" height="11" rx="2.5" stroke="currentColor" />
              <path d="M16 4V8C16.5 8 17 7.5 17 7V5C17 4.5 16.5 4 16 4Z" fill="currentColor" />
              <rect x="2" y="2" width="11" height="8" rx="1" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex flex-col h-[calc(100%-48px)]">
          {/* Screen content */}
          <div className="flex-1 overflow-y-auto relative hide-scrollbar">
            {activeTab === 'home' && (
              <div className="h-full flex items-center justify-center bg-white">
                <p className="text-gray-400">Главный экран</p>
              </div>
            )}
            
            {activeTab === 'transfers' && (
              <div className="h-full flex items-center justify-center bg-white">
                <p className="text-gray-400">Переводы</p>
              </div>
            )}
            
            {activeTab === 'stats' && (
              <div className="h-full flex items-center justify-center bg-white">
                <p className="text-gray-400">Статистика</p>
              </div>
            )}
            
            {activeTab === 'calendar' && (
              <div className="h-full">
                {viewMode === 'month' && (
                  <CalendarGrid 
                    onDayClick={handleDayClick}
                    selectedDay={selectedDay}
                    onAddTransaction={handleAddTransaction}
                    transactions={transactions}
                    onViewModeChange={handleViewModeChange}
                  />
                )}
                {viewMode === 'week' && (
                  <WeekView 
                    onDayClick={handleDayClick}
                    selectedDay={selectedDay}
                    onAddTransaction={handleAddTransaction}
                    onViewModeChange={handleViewModeChange}
                  />
                )}
                {viewMode === 'day' && (
                  <DayView 
                    date={selectedDay || 14}
                    transactions={dayTransactions}
                    onAddTransaction={handleAddTransaction}
                    onPrevDay={() => setSelectedDay((prev) => (prev || 14) - 1)}
                    onNextDay={() => setSelectedDay((prev) => (prev || 14) + 1)}
                    onViewModeChange={handleViewModeChange}
                    onEdit={handleEditTransaction}
                    onDelete={handleDeleteTransaction}
                  />
                )}
              </div>
            )}
            
            {activeTab === 'profile' && (
              <div className="h-full flex items-center justify-center bg-white">
                <p className="text-gray-400">Профиль</p>
              </div>
            )}

            {/* Day details overlay */}
            {selectedDay && activeTab === 'calendar' && viewMode !== 'day' && editMode === null && (
              <DayDetails 
                day={selectedDay} 
                transactions={dayTransactions}
                onClose={handleCloseDayDetails}
                onEdit={handleEditTransaction}
                onDelete={handleDeleteTransaction}
                onAdd={handleAddTransaction}
              />
            )}

            {/* Edit transaction overlay */}
            {editMode && (
              <EditTransaction
                transaction={editingTransaction}
                mode={editMode}
                onSave={handleSaveTransaction}
                onCancel={handleCancelEdit}
              />
            )}
          </div>

          {/* Bottom Navigation */}
          <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </div>

      {/* Instructions */}
      <div className="fixed top-4 left-4 bg-white rounded-xl shadow-lg p-4 max-w-xs">
        <h3 className="mb-2 text-[#00A86B]">Финтех-приложение</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Переключайте режимы: Месяц/Неделя/День</li>
          <li>• Свайпайте операции для редактирования</li>
          <li>• Смотрите статистику по категориям</li>
          <li>• Кликайте на диаграмму для деталей</li>
          <li>• Настраивайте регулярные платежи</li>
        </ul>
      </div>

      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}