'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Users,
  Zap,
  TrendingUp,
  RotateCcw
} from 'lucide-react';
import { useAdminStore } from '@/store';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import UserTable from './UserTable';
import RoomControl from './RoomControl';
import SignOutButton from '../auth/SignOutButton';

type TabId = 'overview' | 'users' | 'rooms';

const tabs: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
  { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'users', label: 'Users & Bots', icon: <Users className="w-4 h-4" /> },
  { id: 'rooms', label: 'Room Control', icon: <Zap className="w-4 h-4" /> }
];

export default function AdminDashboard() {
  const { stats, selectedTab, setSelectedTab, refreshStats } = useAdminStore();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    refreshStats();
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsRefreshing(false);
  };

  const KPIWidget = ({
    label,
    value,
    change,
    icon: Icon,
    color
  }: {
    label: string;
    value: string | number;
    change?: string;
    icon: React.ReactNode;
    color: string;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${color} rounded-lg p-6 border`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-300">{label}</h3>
        <div className="p-2 bg-black/20 rounded-lg">{Icon}</div>
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      {change && <p className="text-sm text-slate-400">{change}</p>}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-slate-400">Platform management and analytics</p>
          </motion.div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-3 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 rounded-lg transition"
            >
              <RotateCcw
                className={`w-5 h-5 text-slate-300 ${
                  isRefreshing ? 'animate-spin' : ''
                }`}
              />
            </motion.button>
            <SignOutButton />
          </div>
        </div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-2"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition ${
                selectedTab === tab.id
                  ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {selectedTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* KPI Widgets */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPIWidget
                  label="Total Handle"
                  value={`$${(stats.totalHandle / 1000).toFixed(1)}K`}
                  change="30-day volume"
                  icon={<TrendingUp className="w-5 h-5 text-blue-400" />}
                  color="bg-blue-500/10 border-blue-500/30"
                />

                <KPIWidget
                  label="Gross Gaming Revenue"
                  value={`$${(stats.ggr / 1000).toFixed(1)}K`}
                  change="House edge ~12%"
                  icon={<TrendingUp className="w-5 h-5 text-green-400" />}
                  color="bg-green-500/10 border-green-500/30"
                />

                <KPIWidget
                  label="Active Tables"
                  value={stats.activeTables}
                  change="Currently running"
                  icon={<BarChart3 className="w-5 h-5 text-purple-400" />}
                  color="bg-purple-500/10 border-purple-500/30"
                />

                <KPIWidget
                  label="Players Online"
                  value={stats.totalOnline}
                  change={`${stats.realPlayersOnline} real, ${stats.botsOnline} bots`}
                  icon={<Users className="w-5 h-5 text-pink-400" />}
                  color="bg-pink-500/10 border-pink-500/30"
                />
              </div>

              {/* Charts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {/* Daily Revenue Chart */}
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Daily Revenue (30 Days)
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={stats.dailyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                      <XAxis
                        dataKey="date"
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#94a3b8' }}
                      />
                      <YAxis
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#94a3b8' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1e293b',
                          border: '1px solid #475569',
                          borderRadius: '8px'
                        }}
                        labelStyle={{ color: '#e2e8f0' }}
                      />
                      <Legend wrapperStyle={{ color: '#94a3b8' }} />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#ec4899"
                        dot={false}
                        strokeWidth={2}
                        name="Daily Revenue"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Weekly Breakdown */}
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Weekly Performance
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={[
                        { week: 'Week 1', revenue: 65000, players: 245 },
                        { week: 'Week 2', revenue: 72000, players: 268 },
                        { week: 'Week 3', revenue: 68000, players: 250 },
                        { week: 'Week 4', revenue: 78000, players: 290 }
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                      <XAxis
                        dataKey="week"
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#94a3b8' }}
                      />
                      <YAxis
                        stroke="#94a3b8"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#94a3b8' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1e293b',
                          border: '1px solid #475569',
                          borderRadius: '8px'
                        }}
                        labelStyle={{ color: '#e2e8f0' }}
                      />
                      <Legend wrapperStyle={{ color: '#94a3b8' }} />
                      <Bar
                        dataKey="revenue"
                        fill="#8b5cf6"
                        name="Revenue"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Statistics Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6"
              >
                <h3 className="text-lg font-bold text-white mb-4">Session Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Avg Session Time</p>
                    <p className="text-2xl font-bold text-white">
                      {stats.avgSessionTime} min
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Real Players</p>
                    <p className="text-2xl font-bold text-green-400">
                      {stats.realPlayersOnline}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Bot Accounts</p>
                    <p className="text-2xl font-bold text-purple-400">
                      {stats.botsOnline}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">House Edge</p>
                    <p className="text-2xl font-bold text-yellow-400">12%</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {selectedTab === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <UserTable />
            </motion.div>
          )}

          {selectedTab === 'rooms' && (
            <motion.div
              key="rooms"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <RoomControl />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
