'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ban, Trash2, DollarSign, Filter, Search } from 'lucide-react';
import { useAuthStore } from '@/store';
import { User, UserRole } from '@/types';

type FilterRole = UserRole | 'ALL';
type FilterStatus = 'ALL' | 'ACTIVE' | 'BANNED';

interface BalanceModalState {
  isOpen: boolean;
  userId: string | null;
  currentBalance: number;
}

export default function UserTable() {
  const { users, banUser, unbanUser, updateUserBalance } = useAuthStore();

  const [filterRole, setFilterRole] = useState<FilterRole>('ALL');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [balanceModal, setBalanceModal] = useState<BalanceModalState>({
    isOpen: false,
    userId: null,
    currentBalance: 0
  });
  const [balanceInput, setBalanceInput] = useState('');

  // Filter non-bot users
  const filteredUsers = users
    .filter(u => !u.isBot)
    .filter(u => filterRole === 'ALL' || u.role === filterRole)
    .filter(u => filterStatus === 'ALL' || u.status === filterStatus)
    .filter(u =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const handleBanToggle = (user: User) => {
    if (user.status === 'BANNED') {
      unbanUser(user.id);
    } else {
      banUser(user.id);
    }
  };

  const openBalanceModal = (user: User) => {
    setBalanceModal({
      isOpen: true,
      userId: user.id,
      currentBalance: user.balance
    });
    setBalanceInput(user.balance.toString());
  };

  const handleBalanceUpdate = () => {
    if (balanceModal.userId) {
      const newBalance = parseFloat(balanceInput);
      if (!isNaN(newBalance)) {
        const difference = newBalance - balanceModal.currentBalance;
        updateUserBalance(balanceModal.userId, difference);
        setBalanceModal({ isOpen: false, userId: null, currentBalance: 0 });
        setBalanceInput('');
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Search Players
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Name or email..."
                className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition"
              />
            </div>
          </div>

          {/* Filters Container */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <Filter className="w-4 h-4 inline mr-2" />
              Filter
            </label>
            <div className="flex gap-2">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value as FilterRole)}
                className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500 transition"
              >
                <option value="ALL">All Roles</option>
                <option value="OWNER">Owner</option>
                <option value="USER">User</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
                className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500 transition"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="BANNED">Banned</option>
              </select>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400">
          Showing {filteredUsers.length} of {users.filter(u => !u.isBot).length} players
        </p>
      </motion.div>

      {/* Table */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="overflow-x-auto rounded-lg border border-slate-700"
      >
        <table className="w-full">
          <thead>
            <tr className="bg-slate-800/50 border-b border-slate-700">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Player
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Role
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                Balance
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Status
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            <AnimatePresence>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <motion.tr
                    key={user.id}
                    variants={rowVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    className="hover:bg-slate-800/30 transition"
                  >
                    {/* Avatar & Name */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-8 h-8 rounded-full border border-purple-500/30"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-white truncate">
                            {user.name}
                          </p>
                          <p className="text-xs text-slate-400 truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.role === 'OWNER'
                            ? 'bg-yellow-500/20 text-yellow-300'
                            : 'bg-purple-500/20 text-purple-300'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Balance */}
                    <td className="px-6 py-4 text-right">
                      <p className="font-mono text-green-400 font-semibold">
                        ${user.balance.toLocaleString()}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status === 'ACTIVE'
                            ? 'bg-green-500/20 text-green-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => openBalanceModal(user)}
                          title="Adjust balance"
                          className="p-2 hover:bg-green-500/20 rounded-lg transition text-green-400"
                        >
                          <DollarSign className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleBanToggle(user)}
                          title={
                            user.status === 'BANNED'
                              ? 'Unban player'
                              : 'Ban player'
                          }
                          className={`p-2 rounded-lg transition ${
                            user.status === 'BANNED'
                              ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                              : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                          }`}
                        >
                          <Ban className="w-4 h-4" />
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          title="Remove player"
                          className="p-2 hover:bg-red-500/20 rounded-lg transition text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <p className="text-slate-400">No players found</p>
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </motion.div>

      {/* Balance Modal */}
      <AnimatePresence>
        {balanceModal.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() =>
              setBalanceModal({ isOpen: false, userId: null, currentBalance: 0 })
            }
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 border border-purple-500/20 rounded-2xl p-6 w-full max-w-md shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                Adjust Player Balance
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Current Balance
                  </label>
                  <p className="text-lg font-mono text-green-400">
                    ${balanceModal.currentBalance.toLocaleString()}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    New Balance
                  </label>
                  <input
                    type="number"
                    value={balanceInput}
                    onChange={(e) => setBalanceInput(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      setBalanceModal({
                        isOpen: false,
                        userId: null,
                        currentBalance: 0
                      })
                    }
                    className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBalanceUpdate}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg transition"
                  >
                    Update
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
