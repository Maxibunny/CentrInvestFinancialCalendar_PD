import { useState, useRef, useEffect } from 'react';
import { Pencil, Trash2, MoreVertical } from 'lucide-react';
import { Transaction } from '../types';

interface SwipeableTransactionProps {
  transaction: Transaction;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transactionId: number) => void;
  showMenu?: boolean;
  onMenuClick?: () => void;
  openMenuId?: number | null;
  setOpenMenuId?: (id: number | null) => void;
}

export function SwipeableTransaction({ 
  transaction, 
  onEdit, 
  onDelete,
  showMenu = false,
  onMenuClick,
  openMenuId,
  setOpenMenuId
}: SwipeableTransactionProps) {
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentX = useRef(0);

  const handleMenuClick = () => {
    if (setOpenMenuId) {
      setOpenMenuId(openMenuId === transaction.id ? null : transaction.id);
    } else if (onMenuClick) {
      onMenuClick();
    }
  };

  useEffect(() => {
    if (!isDragging) {
      // Snap to position
      if (offsetX > 60) {
        setOffsetX(80); // Edit position
      } else if (offsetX < -60) {
        setOffsetX(-80); // Delete position
      } else {
        setOffsetX(0);
      }
    }
  }, [isDragging, offsetX]);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    currentX.current = offsetX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const diff = touch.clientX - startX.current;
    setOffsetX(currentX.current + diff);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX;
    currentX.current = offsetX;
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX.current;
    setOffsetX(currentX.current + diff);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  const handleEdit = () => {
    setOffsetX(0);
    if (setOpenMenuId) {
      setOpenMenuId(null);
    }
    onEdit && onEdit(transaction);
  };

  const handleDelete = () => {
    setOffsetX(0);
    if (setOpenMenuId) {
      setOpenMenuId(null);
    }
    onDelete && onDelete(transaction.id);
  };

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-xl">
        {/* Background actions */}
        <div className="absolute inset-0 flex justify-between items-center">
          {/* Edit - left side (revealed when swiping right) */}
          <div 
            className="h-full flex items-center justify-center px-6 bg-[#FFB020] text-white transition-opacity"
            style={{ 
              width: '80px',
              opacity: offsetX > 0 ? 1 : 0,
            }}
          >
            <Pencil size={20} />
          </div>
          
          {/* Delete - right side (revealed when swiping left) */}
          <div 
            className="h-full flex items-center justify-center px-6 bg-[#F95E5A] text-white ml-auto transition-opacity"
            style={{ 
              width: '80px',
              opacity: offsetX < 0 ? 1 : 0,
            }}
          >
            <Trash2 size={20} />
          </div>
        </div>

        {/* Main content */}
        <div
          className="relative bg-white flex items-center justify-between py-3 px-3 cursor-grab active:cursor-grabbing transition-shadow"
          style={{
            transform: `translateX(${offsetX}px)`,
            transition: isDragging ? 'none' : 'transform 0.3s ease-out',
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">{transaction.icon}</span>
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-gray-900 truncate">{transaction.title}</span>
              {transaction.isRecurring && (
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <span>🔁</span> Регулярный
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`mr-2 ${transaction.amount < 0 ? 'text-gray-900' : 'text-[#00A86B]'}`}>
              {transaction.amount < 0 ? `−${Math.abs(transaction.amount)}` : `+${transaction.amount}`} ₽
            </span>
            {(onMenuClick || setOpenMenuId) && (
              <button
                onClick={handleMenuClick}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Меню"
              >
                <MoreVertical size={18} className="text-gray-600" />
              </button>
            )}
          </div>
        </div>

        {/* Context menu */}
        {openMenuId === transaction.id && (
          <div className="absolute right-2 top-14 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-10 animate-menu">
            <button
              onClick={handleEdit}
              className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors w-full text-left"
            >
              <span className="text-[#FFB020]">✏️</span>
              <span className="text-gray-900">Редактировать</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors w-full text-left"
            >
              <span className="text-[#F95E5A]">🗑️</span>
              <span className="text-gray-900">Удалить</span>
            </button>
          </div>
        )}

        {/* Hidden action buttons for click */}
        {offsetX > 60 && (
          <button
            onClick={handleEdit}
            className="absolute left-0 top-0 bottom-0 w-20 bg-[#FFB020] flex items-center justify-center"
          >
            <Pencil size={20} className="text-white" />
          </button>
        )}
        {offsetX < -60 && (
          <button
            onClick={handleDelete}
            className="absolute right-0 top-0 bottom-0 w-20 bg-[#F95E5A] flex items-center justify-center"
          >
            <Trash2 size={20} className="text-white" />
          </button>
        )}

        <style>{`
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
      </div>
    </div>
  );
}