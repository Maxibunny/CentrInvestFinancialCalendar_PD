import { X, Plus, MoreVertical } from 'lucide-react';
import { Transaction } from '../types';
import { useState } from 'react';
import { SwipeableTransaction } from './SwipeableTransaction';

interface DayDetailsProps {
  day: number;
  transactions: Transaction[];
  onClose: () => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transactionId: number) => void;
  onAdd: () => void;
}

export function DayDetails({ day, transactions, onClose, onEdit, onDelete, onAdd }: DayDetailsProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const weekDays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  // Примерно вычисляем день недели (для демонстрации)
  const dayOfWeek = weekDays[(day + 4) % 7];
  
  // Рассчитываем общую сумму за день
  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);

  const handleEdit = (transaction: Transaction) => {
    setOpenMenuId(null);
    onEdit(transaction);
  };

  const handleDelete = (transactionId: number) => {
    setOpenMenuId(null);
    onDelete(transactionId);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-20 z-40"
        onClick={onClose}
      />
      
      {/* Bottom sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 animate-slide-up">
        {/* FAB button - перемещен наверх */}
        <button
          onClick={onAdd}
          className="absolute -top-7 right-6 w-14 h-14 bg-[#00A86B] rounded-full shadow-xl hover:bg-[#009060] transition-all hover:scale-110 flex items-center justify-center hover:shadow-2xl animate-fade-in-scale"
          aria-label="Добавить операцию"
          style={{ animationDelay: '0.2s' }}
        >
          <Plus size={24} className="text-white" strokeWidth={3} />
          {/* Pulse ring for attention */}
          <span className="absolute inset-0 rounded-full bg-[#00A86B] animate-ping opacity-20" style={{ animationDelay: '0.5s', animationIterationCount: '3' }}></span>
        </button>

        <div className="px-6 py-6">
          {/* Handle */}
          <div className="flex justify-center mb-4">
            <div className="w-10 h-1 bg-gray-300 rounded-full" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <h2 className="text-gray-900">{day} ноября, {dayOfWeek}</h2>
              <div className="flex items-center gap-3 mt-1">
                <p className="text-sm text-gray-500">
                  {transactions.length} {transactions.length === 1 ? 'операция' : transactions.length < 5 ? 'операции' : 'операций'}
                </p>
                {transactions.length > 0 && (
                  <>
                    <span className="text-gray-300">•</span>
                    <p className={`text-sm ${totalAmount < 0 ? 'text-gray-900' : 'text-[#00A86B]'}`}>
                      {totalAmount < 0 ? `−${Math.abs(totalAmount)}` : `+${totalAmount}`} ₽
                    </p>
                  </>
                )}
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
              aria-label="Закрыть"
            >
              <X size={20} className="text-gray-600" />
            </button>
          </div>

          {/* Transactions list */}
          <div className="space-y-1 max-h-[400px] overflow-y-auto overflow-x-hidden pb-4 scrollbar-thin">
            {transactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">💸</span>
                </div>
                <p className="text-gray-400 mb-1">Нет операций</p>
                <p className="text-xs text-gray-400">Нажмите на кнопку "+" чтобы добавить</p>
              </div>
            ) : (
              transactions.map((transaction) => (
                <div key={transaction.id} className="relative">
                  <SwipeableTransaction
                    transaction={transaction}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onMenuClick={() => setOpenMenuId(openMenuId === transaction.id ? null : transaction.id)}
                  />
                  
                  {/* Context menu */}
                  {openMenuId === transaction.id && (
                    <div className="absolute right-2 top-14 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-10 animate-menu">
                      <button
                        onClick={() => handleEdit(transaction)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors w-full text-left"
                      >
                        <span className="text-[#FFB020]">✏️</span>
                        <span className="text-gray-900">Редактировать</span>
                      </button>
                      <button
                        onClick={() => handleDelete(transaction.id)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors w-full text-left"
                      >
                        <span className="text-[#F95E5A]">🗑️</span>
                        <span className="text-gray-900">Удалить</span>
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bottom padding for safe area */}
        <div className="h-8" />
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        @keyframes fade-in-scale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.3s ease-out;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #E6E6E6 transparent;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: #E6E6E6;
          border-radius: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: #D0D0D0;
        }
        @keyframes menu {
          from {
            transform: translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-menu {
          animation: menu 0.3s ease-out;
        }
      `}</style>
    </>
  );
}