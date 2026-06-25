import { create } from 'zustand';
import { AdminStats, AdminState } from '@/types';

const ADMIN_LOGIN = 'admin1234';
const ADMIN_PASSWORD = '12345678';
const LOCK_DURATION = 30000;

const generateDailyRevenue = () => {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      revenue: 5000 + Math.floor(Math.random() * 15000)
    });
  }
  return data;
};

const generateStats = (): AdminStats => {
  const revenue = generateDailyRevenue();
  const totalHandle = revenue.reduce((sum, d) => sum + d.revenue, 0);
  const ggr = totalHandle * 0.12;

  return {
    totalHandle,
    ggr,
    activeTables: 12,
    totalOnline: 156,
    realPlayersOnline: 45,
    botsOnline: 111,
    avgSessionTime: 45,
    dailyRevenue: revenue
  };
};

interface AdminStore extends AdminState {
  login: (username: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  refreshStats: () => void;
  setSelectedTab: (tab: string) => void;
}

export const useAdminStore = create<AdminStore>((set, get) => ({
  isAuthenticated: false,
  isLocked: false,
  lockUntil: null,
  stats: generateStats(),
  selectedTab: 'overview',

  login: (username: string, password: string) => {
    const { isLocked, lockUntil } = get();

    if (isLocked && lockUntil && Date.now() < lockUntil) {
      const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
      return { success: false, message: `Account locked. Try again in ${remaining} seconds.` };
    }

    if (username === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
      set({
        isAuthenticated: true,
        isLocked: false,
        lockUntil: null
      });
      return { success: true, message: 'Welcome to Admin Dashboard' };
    }

    // Lock on failed attempt
    set({
      isLocked: true,
      lockUntil: Date.now() + LOCK_DURATION
    });

    // Auto-unlock after duration
    setTimeout(() => {
      set({ isLocked: false, lockUntil: null });
    }, LOCK_DURATION);

    return { success: false, message: 'Invalid credentials. Account locked for 30 seconds.' };
  },

  logout: () => {
    set({
      isAuthenticated: false,
      selectedTab: 'overview'
    });
  },

  refreshStats: () => {
    set({ stats: generateStats() });
  },

  setSelectedTab: (tab: string) => {
    set({ selectedTab: tab });
  }
}));
