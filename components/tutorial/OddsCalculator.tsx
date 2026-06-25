'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useOddsCalculator } from '@/hooks/useTutorial';
import { Percent, Zap, Target } from 'lucide-react';
import { Card } from '@/types';

export const OddsCalculator: React.FC = () => {
  // Sample default cards for demonstration
  const defaultPlayerCards: Card[] = [
    { suit: 'hearts', rank: 'A', faceUp: true },
    { suit: 'spades', rank: 'K', faceUp: true },
  ];

  const defaultCommunityCards: Card[] = [
    { suit: 'diamonds', rank: 'J', faceUp: true },
    { suit: 'clubs', rank: '10', faceUp: true },
    { suit: 'hearts', rank: '9', faceUp: true },
  ];

  const [playerCards] = useState<Card[]>(defaultPlayerCards);
  const [communityCards] = useState<Card[]>(defaultCommunityCards);

  const odds = useOddsCalculator(playerCards, communityCards);

  const renderSuitSymbol = (suit: string): string => {
    const suitMap: Record<string, string> = {
      hearts: '♥',
      diamonds: '♦',
      clubs: '♣',
      spades: '♠',
    };
    return suitMap[suit] || suit;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100 },
    },
  };

  return (
    <motion.div
      className="space-y-6 h-full overflow-y-auto pr-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Your Cards */}
      <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg p-4 border border-blue-500 border-opacity-50">
        <h3 className="text-sm font-semibold text-blue-200 uppercase mb-3 flex items-center gap-2">
          <Target className="w-4 h-4" />
          Your Hand
        </h3>
        <div className="flex gap-3 justify-center">
          {playerCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded px-3 py-2 text-center shadow-lg transform hover:scale-105 transition-transform"
            >
              <div className={`text-xl font-bold ${
                card.suit === 'hearts' || card.suit === 'diamonds'
                  ? 'text-red-600'
                  : 'text-black'
              }`}>
                {card.rank}
              </div>
              <div className={`text-lg ${
                card.suit === 'hearts' || card.suit === 'diamonds'
                  ? 'text-red-600'
                  : 'text-black'
              }`}>
                {renderSuitSymbol(card.suit)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Community Cards */}
      <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-900 to-purple-700 rounded-lg p-4 border border-purple-500 border-opacity-50">
        <h3 className="text-sm font-semibold text-purple-200 uppercase mb-3">Community Cards</h3>
        <div className="flex gap-2 justify-center flex-wrap">
          {communityCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded px-2 py-1 text-center shadow-md"
            >
              <div className={`text-base font-bold ${
                card.suit === 'hearts' || card.suit === 'diamonds'
                  ? 'text-red-600'
                  : 'text-black'
              }`}>
                {card.rank}
              </div>
              <div className={`text-sm ${
                card.suit === 'hearts' || card.suit === 'diamonds'
                  ? 'text-red-600'
                  : 'text-black'
              }`}>
                {renderSuitSymbol(card.suit)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Win Rate */}
      <motion.div variants={itemVariants} className="bg-gradient-to-br from-green-900 to-green-700 rounded-lg p-4 border border-green-500 border-opacity-50">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-green-200 uppercase flex items-center gap-2">
            <Percent className="w-4 h-4" />
            Hand Strength
          </h3>
          <span className="text-2xl font-bold text-green-300">{odds.winRate.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-black bg-opacity-30 rounded-full h-3 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-green-400 to-green-300 h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${odds.winRate}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <p className="text-xs text-green-200 mt-2">Estimated win probability against random opponent</p>
      </motion.div>

      {/* Draws */}
      <div className="grid grid-cols-2 gap-3">
        {/* Flush Draw */}
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-cyan-900 to-cyan-700 rounded-lg p-3 border border-cyan-500 border-opacity-50">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-cyan-200 uppercase">Flush Draw</h4>
            <span className="text-xl font-bold text-cyan-300">{odds.flushDraw.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-black bg-opacity-30 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-cyan-400 to-cyan-300 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(odds.flushDraw, 100)}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </motion.div>

        {/* Straight Draw */}
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-lg p-3 border border-indigo-500 border-opacity-50">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-indigo-200 uppercase">Straight Draw</h4>
            <span className="text-xl font-bold text-indigo-300">{odds.straightDraw.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-black bg-opacity-30 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-indigo-400 to-indigo-300 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(odds.straightDraw, 100)}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Outs */}
      <motion.div variants={itemVariants} className="bg-gradient-to-br from-orange-900 to-orange-700 rounded-lg p-4 border border-orange-500 border-opacity-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-300" />
            <h3 className="text-sm font-semibold text-orange-200 uppercase">Outs Available</h3>
          </div>
          <span className="text-3xl font-bold text-orange-300">{odds.outs}</span>
        </div>
        <p className="text-xs text-orange-200 mt-2">
          Cards that would improve your hand strength
        </p>
      </motion.div>

      {/* Info */}
      <motion.div variants={itemVariants} className="bg-black bg-opacity-40 rounded-lg p-3 border border-gray-600 border-opacity-50">
        <p className="text-xs text-gray-300 leading-relaxed">
          💡 <strong>Tip:</strong> Use odds calculations to make informed decisions. Compare pot odds to your equity to determine if a call is profitable in the long run.
        </p>
      </motion.div>
    </motion.div>
  );
};
