'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { useAuthStore } from '@/store';

interface SignOutButtonProps {
  className?: string;
  variant?: 'default' | 'ghost' | 'outline';
}

export default function SignOutButton({
  className = '',
  variant = 'default'
}: SignOutButtonProps) {
  const router = useRouter();
  const { signOut } = useAuthStore();

  const handleSignOut = () => {
    signOut();
    router.push('/login');
  };

  const baseStyles = 'flex items-center gap-2 font-semibold rounded-lg transition px-4 py-2';

  const variantStyles = {
    default:
      'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-purple-500/50',
    ghost:
      'text-slate-400 hover:text-white hover:bg-slate-700/50',
    outline:
      'border border-purple-500/30 text-purple-300 hover:border-purple-500 hover:bg-purple-500/10'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleSignOut}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <LogOut className="w-4 h-4" />
      Sign Out
    </motion.button>
  );
}
