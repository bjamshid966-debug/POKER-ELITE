'use client';

import { Card } from '@/types';
import { motion } from 'framer-motion';

interface PlayingCardProps {
  card: Card;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const suitSymbols: Record<string, { symbol: string; color: string }> = {
  hearts: { symbol: '♥', color: 'text-red-600' },
  diamonds: { symbol: '♦', color: 'text-red-600' },
  clubs: { symbol: '♣', color: 'text-gray-900' },
  spades: { symbol: '♠', color: 'text-gray-900' }
};

const sizeClasses = {
  sm: 'w-10 h-14 text-sm',
  md: 'w-14 h-20 text-base',
  lg: 'w-16 h-24 text-lg'
};

const innerSizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base'
};

export function PlayingCard({ card, size = 'md', className = '' }: PlayingCardProps) {
  const { suit, rank, faceUp } = card;
  const suitInfo = suitSymbols[suit] || suitSymbols.hearts;

  if (!faceUp) {
    return (
      <motion.div
        initial={{ rotateY: 180, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`${sizeClasses[size]} ${className} playing-card-back relative`}
      >
        <div className="absolute inset-2 border border-yellow-500/30 rounded" />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ rotateY: 180, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`${sizeClasses[size]} ${className} playing-card bg-white`}
    >
      <div className={`absolute top-1 left-1 ${innerSizeClasses[size]} ${suitInfo.color}`}>
        <div className="font-bold">{rank}</div>
        <div>{suitInfo.symbol}</div>
      </div>
      <div className={`text-2xl ${suitInfo.color}`}>
        {suitInfo.symbol}
      </div>
      <div className={`absolute bottom-1 right-1 rotate-180 ${innerSizeClasses[size]} ${suitInfo.color}`}>
        <div className="font-bold">{rank}</div>
        <div>{suitInfo.symbol}</div>
      </div>
    </motion.div>
  );
}

export function CardPlaceholder({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <div className={`${sizeClasses[size]} ${className} playing-card-back opacity-30`} />
  );
}

export function CardMini({ suit, rank }: { suit: string; rank: string }) {
  const suitInfo = suitSymbols[suit] || suitSymbols.hearts;

  return (
    <span className={`inline-flex items-center gap-0.5 ${suitInfo.color}`}>
      <span className="font-bold text-xs">{rank}</span>
      <span className="text-xs">{suitInfo.symbol}</span>
    </span>
  );
}
