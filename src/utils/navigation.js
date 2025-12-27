import { 
  LayoutDashboard, 
  BarChart3, 
  Wallet, 
  Zap, 
  MessageSquare, 
  LineChart, 
  User 
} from 'lucide-react';

export const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Анализ', path: '/analysis', icon: BarChart3 },
  { name: 'Траты', path: '/expenses', icon: Wallet },
  { name: 'Симулятор', path: '/simulator', icon: Zap },
  { name: 'Статистика', path: '/statistics', icon: LineChart },
  { name: 'AI Помощник', path: '/ai-helper', icon: MessageSquare },
  { name: 'Профиль', path: '/profile', icon: User },
];