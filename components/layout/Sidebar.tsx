'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store';
import {
  ChevronLeft,
  ChevronRight,
  User,
  Trophy,
  TrendingUp,
  Target,
  Zap,
  Gift,
  BarChart3,
  Clock,
  Star,
} from 'lucide-react';

export interface SidebarProps {
  isCollapsed?: boolean;
  onToggle?: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  onToggle,
}) => {
  const { currentUser, isAuthenticated } = useAuthStore();
  const [collapsed, setCollapsed] = useState(isCollapsed);

  const handleToggle = () => {
    const newState = !collapsed;
    setCollapsed(newState);
    onToggle?.(newState);
  };

  if (!isAuthenticated || !currentUser) {
    return null;
  }

  const stats = [
    {
      label: 'Total Wins',
      value: '234',
      icon: Trophy,
      color: 'from-yellow-600 to-yellow-500',
    },
    {
      label: 'Win Rate',
      value: '58%',
      icon: TrendingUp,
      color: 'from-green-600 to-green-500',
    },
    {
      label: 'Sessions',
      value: '89',
      icon: BarChart3,
      color: 'from-blue-600 to-blue-500',
    },
    {
      label: 'Streak',
      value: '7',
      icon: Zap,
      color: 'from-orange-600 to-orange-500',
    },
  ];

  const quickActions = [
    {
      label: 'Play Now',
      icon: Target,
      color: 'from-blue-600 to-blue-700',
      href: '/poker',
    },
    {
      label: 'Bonuses',
      icon: Gift,
      color: 'from-purple-600 to-purple-700',
      href: '/bonuses',
    },
    {
      label: 'Leaderboard',
      icon: Trophy,
      color: 'from-yellow-600 to-yellow-700',
      href: '/leaderboard',
    },
  ];

  const recentGames = [
    {
      id: 1,
      name: 'Texas Hold\'em',
      stake: '$0.25/$0.50',
      result: 'win',
      amount: '+$45.50',
      time: '2 hours ago',
    },
    {
      id: 2,
      name: 'Omaha',
      stake: '$1/$2',
      result: 'loss',
      amount: '-$30.00',
      time: '5 hours ago',
    },
    {
      id: 3,
      name: 'Texas Hold\'em',
      stake: '$0.50/$1',
      result: 'win',
      amount: '+$120.75',
      time: '1 day ago',
    },
  ];

  const promotions = [
    {
      id: 1,
      name: 'Weekly Rake Back',
      bonus: '20%',
      status: 'active',
    },
    {
      id: 2,
      name: 'Deposit Match',
      bonus: '100%',
      status: 'available',
    },
    {
      id: 3,
      name: 'VIP Rewards',
      bonus: '+5pts',
      status: 'progress',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? '80px' : '320px' }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-16 bottom-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800 shadow-xl overflow-hidden z-30"
    >
      <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {/* Toggle Button */}
        <button
          onClick={handleToggle}
          className="absolute top-4 right-2 z-10 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-slate-300" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-slate-300" />
          )}
        </button>

        <div className="p-4 space-y-6">
          {/* User Card */}
          <AnimatePresence mode="wait">
            {!collapsed ? (
              <motion.div
                key="expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-4 border border-blue-700 border-opacity-50"
              >
                <div className="flex items-center gap-3 mb-3">
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-10 h-10 rounded-full border-2 border-blue-400"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-700 border-2 border-blue-400 flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-200" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-blue-200">
                      {currentUser.role}
                    </p>
                  </div>
                </div>

                <div className="bg-black bg-opacity-30 rounded-lg p-2">
                  <p className="text-xs text-blue-200 mb-1">Balance</p>
                  <p className="text-lg font-bold text-green-400">
                    ${currentUser.balance.toFixed(2)}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-900 to-blue-800 border-2 border-blue-700 flex items-center justify-center">
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full rounded-lg object-cover"
                    />
                  ) : (
                    <User className="w-6 h-6 text-blue-300" />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!collapsed && (
            <>
              {/* Stats Grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                <h3 className="text-xs font-bold text-slate-400 uppercase px-2">
                  Your Stats
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.label}
                        variants={itemVariants}
                        className={`bg-gradient-to-br ${stat.color} rounded-lg p-3 border border-opacity-50 border-white shadow-lg`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="w-3 h-3 text-white" />
                          <span className="text-xs font-semibold text-white opacity-80">
                            {stat.label}
                          </span>
                        </div>
                        <p className="text-lg font-bold text-white">
                          {stat.value}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                <h3 className="text-xs font-bold text-slate-400 uppercase px-2">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <motion.a
                        key={action.label}
                        href={action.href}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r ${action.color} text-white font-medium text-sm transition-all duration-200 hover:shadow-lg`}
                      >
                        <Icon className="w-4 h-4" />
                        {action.label}
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Recent Games */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                <h3 className="text-xs font-bold text-slate-400 uppercase px-2">
                  Recent Games
                </h3>
                <div className="space-y-2">
                  {recentGames.map((game) => (
                    <motion.div
                      key={game.id}
                      variants={itemVariants}
                      className="bg-slate-800 bg-opacity-50 rounded-lg p-2 border border-slate-700 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-slate-200">
                          {game.name}
                        </p>
                        <span
                          className={`font-bold ${
                            game.result === 'win'
                              ? 'text-green-400'
                              : 'text-red-400'
                          }`}
                        >
                          {game.amount}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>{game.stake}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {game.time}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Promotions */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                <h3 className="text-xs font-bold text-slate-400 uppercase px-2">
                  Promotions
                </h3>
                <div className="space-y-2">
                  {promotions.map((promo) => (
                    <motion.button
                      key={promo.id}
                      variants={itemVariants}
                      className="w-full bg-gradient-to-r from-amber-900 to-amber-800 rounded-lg p-2 border border-amber-700 border-opacity-50 text-left text-xs hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-amber-100">
                          {promo.name}
                        </p>
                        <span className="flex items-center gap-1 text-amber-300">
                          <Star className="w-3 h-3" />
                          {promo.bonus}
                        </span>
                      </div>
                      <div
                        className={`text-xs font-medium ${
                          promo.status === 'active'
                            ? 'text-green-400'
                            : 'text-amber-200'
                        }`}
                      >
                        {promo.status === 'active' && '✓ Active'}
                        {promo.status === 'available' && '→ Claim Now'}
                        {promo.status === 'progress' && '⏳ In Progress'}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </motion.aside>
  );
};
