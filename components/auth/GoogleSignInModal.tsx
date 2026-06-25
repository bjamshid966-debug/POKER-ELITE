'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock } from 'lucide-react';
import { useAuthStore } from '@/store';

interface GoogleAccount {
  email: string;
  name: string;
  avatar: string;
  isOwner?: boolean;
}

interface GoogleSignInModalProps {
  onSelect: (email: string) => void;
  onClose: () => void;
}

const mockGoogleAccounts: GoogleAccount[] = [
  {
    email: 'bjamshid966@gmail.com',
    name: 'Jamshid - Owner',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1b0f0c6c665?w=100&h=100&fit=crop',
    isOwner: true
  },
  {
    email: 'player@gmail.com',
    name: 'Alex Player',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    email: 'john.doe@gmail.com',
    name: 'John Doe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  }
];

export default function GoogleSignInModal({ onSelect, onClose }: GoogleSignInModalProps) {
  const router = useRouter();
  const { googleSignIn } = useAuthStore();

  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAccountSelect = (email: string) => {
    setSelectedEmail(email);
    onSelect(email);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEmail && password) {
      onSelect(selectedEmail);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-slate-800/90 backdrop-blur border border-purple-500/20 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <h2 className="text-xl font-bold text-white">Sign in with Google</h2>
            <button
              type="button"
              aria-label="Close sign in modal"
              onClick={onClose}
              className="p-1 hover:bg-slate-700 rounded-lg transition"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {!showPasswordPrompt ? (
              <>
                <p className="text-slate-300 text-sm mb-6">
                  Choose an account to continue
                </p>

                <div className="space-y-3">
                  {mockGoogleAccounts.map((account) => (
                    <motion.button
                      key={account.email}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAccountSelect(account.email)}
                      disabled={isLoading}
                      className="w-full flex items-center gap-4 p-4 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-purple-500/50 rounded-lg transition group cursor-pointer disabled:opacity-50"
                    >
                      <img
                        src={account.avatar}
                        alt={account.name}
                        className="w-12 h-12 rounded-full border 2 border-purple-500/30 group-hover:border-purple-500/60 transition"
                      />
                      <div className="flex-1 text-left">
                        <p className="font-medium text-white group-hover:text-purple-300 transition">
                          {account.name}
                        </p>
                        <p className="text-sm text-slate-400">{account.email}</p>
                      </div>
                      {account.isOwner && (
                        <span className="px-2 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded text-xs font-semibold text-yellow-300">
                          Owner
                        </span>
                      )}
                    </motion.button>
                  ))}
                </div>

                <p className="text-xs text-slate-500 mt-6 text-center">
                  This is a simulation. In production, this would redirect to Google OAuth.
                </p>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <img
                    src={mockGoogleAccounts.find(a => a.email === selectedEmail)?.avatar}
                    alt="Selected account"
                    className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-purple-500/50"
                  />
                  <p className="text-white font-medium">
                    {mockGoogleAccounts.find(a => a.email === selectedEmail)?.name}
                  </p>
                  <p className="text-slate-400 text-sm">{selectedEmail}</p>
                </div>

                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        disabled={isLoading}
                        autoFocus
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded p-2"
                    >
                      {error}
                    </motion.p>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordPrompt(false);
                        setPassword('');
                        setError('');
                      }}
                      disabled={isLoading}
                      className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading || !password}
                      className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition"
                    >
                      {isLoading ? 'Signing in...' : 'Continue'}
                    </button>
                  </div>
                </form>

                <p className="text-xs text-slate-500 mt-6 text-center">
                  Use password: <span className="font-mono">jamshid</span>
                </p>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
