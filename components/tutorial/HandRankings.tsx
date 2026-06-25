'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useHandRankings } from '@/hooks/useTutorial';
import { Zap, TrendingUp } from 'lucide-react';

export const HandRankings: React.FC = () => {
  const rankings = useHandRankings();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100 },
    },
  };

  const getCardColor = (index: number): string => {
    const colors = [
      'from-red-900 to-red-700',
      'from-orange-900 to-orange-700',
      'from-yellow-900 to-yellow-700',
      'from-lime-900 to-lime-700',
      'from-emerald-900 to-emerald-700',
      'from-teal-900 to-teal-700',
      'from-cyan-900 to-cyan-700',
      'from-blue-900 to-blue-700',
      'from-indigo-900 to-indigo-700',
      'from-purple-900 to-purple-700',
    ];
    return colors[index] || colors[0];
  };

  const renderSuitSymbol = (suit: string): string => {
    const suitMap: Record<string, string> = {
      hearts: '♥',
      diamonds: '♦',
      clubs: '♣',
      spades: '♠',
    };
    return suitMap[suit] || suit;
  };

  return (
    <motion.div
      className="h-full overflow-y-auto pr-4 space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {rankings.map((ranking, index) => (
        <motion.div
          key={ranking.rank}
          variants={cardVariants}
          className={`bg-gradient-to-br ${getCardColor(index)} rounded-lg p-4 border border-opacity-30 border-white shadow-lg hover:shadow-xl transition-shadow duration-300`}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-1">{ranking.name}</h3>
              <p className="text-sm text-gray-200">{ranking.description}</p>
            </div>
            <div className="ml-4 text-center">
              <div className="inline-flex items-center gap-2 bg-black bg-opacity-40 rounded-lg px-3 py-2">
                <TrendingUp className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-bold text-yellow-300">
                  {(ranking.probability).toFixed(3)}%
                </span>
              </div>
            </div>
          </div>

          {/* Example Cards */}
          <div className="flex gap-2 items-center justify-start">
            <span className="text-xs font-semibold text-gray-300 uppercase">Example:</span>
            <div className="flex gap-2 flex-wrap">
              {ranking.example.map((card, cardIndex) => (
                <div
                  key={cardIndex}
                  className="bg-white rounded px-2 py-1 text-center shadow-md"
                >
                  <div className={`text-lg font-bold ${
                    card.suit === 'hearts' || card.suit === 'diamonds'
                      ? 'text-red-600'
                      : 'text-black'
                  }`}>
                    {card.rank}
                  </div>
                  <div className={`text-base ${
                    card.suit === 'hearts' || card.suit === 'diamonds'
                      ? 'text-red-600'
                      : 'text-black'
                  }`}>
                    {renderSuitSymbol(card.suit)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rank Badge */}
          <div className="mt-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-300" />
            <span className="text-xs font-semibold text-gray-300">
              #{index + 1} Strongest Hand
            </span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
