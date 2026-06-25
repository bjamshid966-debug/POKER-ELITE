'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, AlertCircle, Clock } from 'lucide-react';
import { useAdminStore } from '@/store';

export default function AdminLogin() {
  const router = useRouter();
  const { login, isLocked, lockUntil } = useAdminStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shakeError, setShakeError] = useState(false);
  const [lockdownTime, setLockdownTime] = useState<number | null>(null);

  // Update lockdown timer
  useEffect(() => {
    if (!isLocked || !lockUntil) {
      setLockdownTime(null);
      return;
    }

    const interval = setInterval(() => {
      const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
      if (remaining <= 0) {
        setLockdownTime(null);
        clearInterval(interval);
      } else {
        setLockdownTime(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isLocked, lockUntil]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = login(username, password);

      if (result.success) {
        router.push('/admin/dashboard');
      } else {
        setError(result.message);
        setShakeError(true);
        setTimeout(() => setShakeError(false), 600);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const shakeVariants = {
    shake: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.6 }
    }
  };

  const isFormDisabled = isLoading || isLocked;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-slate-800/50 backdrop-blur border border-red-500/20 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="flex justify-center mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="p-3 bg-red-500/10 border border-red-500/30 rounded-full"
              >
                <Lock className="w-6 h-6 text-red-400" />
              </motion.div>
            </div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-slate-400">Secure administrator access</p>
          </motion.div>

          {/* Lockout Warning */}
          {isLocked && lockdownTime !== null && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex gap-3"
            >
              <Clock className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-yellow-300 text-sm">Account Locked</p>
                <p className="text-xs text-yellow-200">
                  Too many failed attempts. Try again in {lockdownTime}s
                </p>
              </div>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin username"
                className="w-full px-4 py-3 bg-slate-700/50 border border-red-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition"
                disabled={isFormDisabled}
              />
            </motion.div>

            {/* Password Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-700/50 border border-red-500/30 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition"
                disabled={isFormDisabled}
              />
            </motion.div>

            {/* Error Display */}
            {error && !isLocked && (
              <motion.div
                variants={shakeVariants}
                animate={shakeError ? 'shake' : 'initial'}
                className="flex gap-3 bg-red-500/10 border border-red-500/30 rounded-lg p-3"
              >
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-300">{error}</p>
              </motion.div>
            )}

            {/* Login Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={!isFormDisabled ? { scale: 1.02 } : {}}
              whileTap={!isFormDisabled ? { scale: 0.98 } : {}}
              type="submit"
              disabled={isFormDisabled}
              className="w-full py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition duration-200 shadow-lg hover:shadow-red-500/50"
            >
              {isLoading ? 'Verifying...' : isLocked ? 'Account Locked' : 'Login'}
            </motion.button>
          </form>

          {/* Demo Credentials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg"
          >
            <p className="text-xs font-semibold text-blue-300 mb-2">Demo Credentials:</p>
            <p className="text-xs text-blue-200">
              Username: <span className="font-mono">admin1234</span>
            </p>
            <p className="text-xs text-blue-200">
              Password: <span className="font-mono">12345678</span>
            </p>
            <p className="text-xs text-blue-300 mt-2">
              Failed login: 30-second lockout
            </p>
          </motion.div>

          {/* Security Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 p-4 bg-slate-700/50 border border-slate-600 rounded-lg"
          >
            <p className="text-xs text-slate-400 text-center">
              This admin panel controls sensitive platform operations.
              <br />
              All access is logged and monitored.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
