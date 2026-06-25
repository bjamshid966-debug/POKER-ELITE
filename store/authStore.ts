import { create } from 'zustand';
import { User, UserRole, BotStyle } from '@/types';

const generateId = () => Math.random().toString(36).substring(2, 15);

const BOT_NAMES = [
  'Ace Hunter', 'Lucky Lou', 'Royal Flush Rick', 'Diamond Dan',
  'Poker Pete', 'Johnny Ace', 'Wild Card Willie', 'Texas Tom',
  'River Rachel', 'Queen Quinn', 'King Kenny', 'Jack Flash'
];

const BOT_AVATARS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
];

const BOT_STYLES: BotStyle[] = ['tight-passive', 'loose-aggressive', 'tight-aggressive', 'loose-passive'];

const createBotUser = (index: number): User => {
  const nameIndex = index % BOT_NAMES.length;
  const avatarIndex = index % BOT_AVATARS.length;
  const styleIndex = index % BOT_STYLES.length;

  return {
    id: generateId(),
    email: `bot${index}@pokerai.casino`,
    password: '',
    name: BOT_NAMES[nameIndex],
    avatar: BOT_AVATARS[avatarIndex],
    role: 'BOT',
    balance: 1000 + Math.floor(Math.random() * 9000),
    status: 'ACTIVE',
    createdAt: new Date(),
    isBot: true,
    botStyle: BOT_STYLES[styleIndex]
  };
};

// Initial bot pool
const initialBots: User[] = Array.from({ length: 20 }, (_, i) => createBotUser(i));

const OWNER_EMAIL = 'bjamshid966@gmail.com';
const OWNER_PASSWORD = 'jamshid';

const initialUsers: User[] = [
  {
    id: 'owner-001',
    email: OWNER_EMAIL,
    password: OWNER_PASSWORD,
    name: 'Jamshid - Owner',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1b0f0c6c665?w=100&h=100&fit=crop',
    role: 'OWNER',
    balance: 100000,
    status: 'ACTIVE',
    createdAt: new Date('2024-01-01'),
    isBot: false
  },
  {
    id: 'regular-user-001',
    email: 'user@gmail.com',
    password: 'user123',
    name: 'Regular Player',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    role: 'USER',
    balance: 5000,
    status: 'ACTIVE',
    createdAt: new Date('2024-06-01'),
    isBot: false
  },
  {
    id: 'player-001',
    email: 'player@gmail.com',
    password: 'player123',
    name: 'Alex Player',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    role: 'USER',
    balance: 4500,
    status: 'ACTIVE',
    createdAt: new Date('2024-08-01'),
    isBot: false
  },
  {
    id: 'john-doe-001',
    email: 'john.doe@gmail.com',
    password: 'doe123',
    name: 'John Doe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    role: 'USER',
    balance: 3800,
    status: 'ACTIVE',
    createdAt: new Date('2024-08-05'),
    isBot: false
  },
  ...initialBots
];

interface AuthStore {
  isAuthenticated: boolean;
  currentUser: User | null;
  users: User[];
  googleSignIn: (selectedEmail: string) => { success: boolean; message: string };
  emailSignIn: (email: string, password: string) => { success: boolean; message: string };
  signOut: () => void;
  updateUserBalance: (userId: string, amount: number) => void;
  banUser: (userId: string) => void;
  unbanUser: (userId: string) => void;
  addBot: (name: string, style: BotStyle) => User;
  removeBot: (botId: string) => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  isAuthenticated: false,
  currentUser: null,
  users: initialUsers,

  googleSignIn: (selectedEmail: string) => {
    const { users } = get();

    if (selectedEmail === OWNER_EMAIL) {
      const owner = users.find(u => u.email === OWNER_EMAIL);
      if (owner) {
        set({
          isAuthenticated: true,
          currentUser: { ...owner, role: 'OWNER' }
        });
        return { success: true, message: 'Welcome back, Owner!' };
      }
    }

    const existingUser = users.find(u => u.email === selectedEmail && !u.isBot);
    if (existingUser) {
      if (existingUser.status === 'BANNED') {
        return { success: false, message: 'This account has been banned.' };
      }
      set({
        isAuthenticated: true,
        currentUser: existingUser
      });
      return { success: true, message: 'Welcome back!' };
    }

    // New user via Google - requires manual password setup (in real app)
    // For simulation, we'll redirect to password setup
    return {
      success: false,
      message: 'This email is not registered. Please use email/password sign up.'
    };
  },

  emailSignIn: (email: string, password: string) => {
    const { users } = get();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && !u.isBot);

    if (!user) {
      return {
        success: false,
        message: 'Authentication Error: The specified Email or Password is not registered in the system! Access blocked.'
      };
    }

    if (user.status === 'BANNED') {
      return {
        success: false,
        message: 'This account has been banned. Access denied.'
      };
    }

    if (user.password !== password) {
      return {
        success: false,
        message: 'Authentication Error: The specified Email or Password is not registered in the system! Access blocked.'
      };
    }

    // Upgrade to OWNER if owner credentials
    const role: UserRole = email === OWNER_EMAIL ? 'OWNER' : user.role;

    set({
      isAuthenticated: true,
      currentUser: { ...user, role }
    });

    return { success: true, message: 'Welcome back!' };
  },

  signOut: () => {
    set({
      isAuthenticated: false,
      currentUser: null
    });
  },

  updateUserBalance: (userId: string, amount: number) => {
    set(state => ({
      users: state.users.map(u =>
        u.id === userId ? { ...u, balance: Math.max(0, u.balance + amount) } : u
      ),
      currentUser: state.currentUser?.id === userId
        ? { ...state.currentUser, balance: Math.max(0, state.currentUser.balance + amount) }
        : state.currentUser
    }));
  },

  banUser: (userId: string) => {
    set(state => ({
      users: state.users.map(u =>
        u.id === userId ? { ...u, status: 'BANNED' as const } : u
      )
    }));
  },

  unbanUser: (userId: string) => {
    set(state => ({
      users: state.users.map(u =>
        u.id === userId ? { ...u, status: 'ACTIVE' as const } : u
      )
    }));
  },

  addBot: (name: string, style: BotStyle) => {
    const newBot: User = {
      id: generateId(),
      email: `bot-${generateId()}@pokerai.casino`,
      password: '',
      name,
      avatar: BOT_AVATARS[Math.floor(Math.random() * BOT_AVATARS.length)],
      role: 'BOT',
      balance: 1000 + Math.floor(Math.random() * 9000),
      status: 'ACTIVE',
      createdAt: new Date(),
      isBot: true,
      botStyle: style
    };

    set(state => ({
      users: [...state.users, newBot]
    }));

    return newBot;
  },

  removeBot: (botId: string) => {
    set(state => ({
      users: state.users.filter(u => u.id !== botId || !u.isBot)
    }));
  }
}));
