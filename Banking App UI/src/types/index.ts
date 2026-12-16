export interface Transaction {
  id: number;
  icon: string;
  title: string;
  amount: number;
  category: string;
  isRecurring: boolean;
  recurringInterval?: number;
  recurringUnit?: 'days' | 'weeks' | 'months';
  recurringTime?: string; // Формат "HH:MM"
  date?: string; // ISO строка даты
}

export type EditMode = 'add' | 'edit';

export type ViewMode = 'month' | 'week' | 'day';