import { Home, ArrowLeftRight, BarChart3, Calendar, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'transfers' | 'stats' | 'calendar' | 'profile';
  onTabChange: (tab: 'home' | 'transfers' | 'stats' | 'calendar' | 'profile') => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home' as const, icon: Home, label: 'Главная' },
    { id: 'transfers' as const, icon: ArrowLeftRight, label: 'Переводы' },
    { id: 'stats' as const, icon: BarChart3, label: 'Статистика' },
    { id: 'calendar' as const, icon: Calendar, label: 'Календарь' },
    { id: 'profile' as const, icon: User, label: 'Профиль' },
  ];

  return (
    <div className="border-t border-gray-200 bg-white px-6 py-3">
      <div className="flex items-center justify-between">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center gap-1 transition-colors"
            >
              <Icon 
                size={24} 
                className={isActive ? 'text-[#00A86B]' : 'text-gray-400'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-xs ${isActive ? 'text-[#00A86B]' : 'text-gray-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
