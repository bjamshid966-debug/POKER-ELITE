'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, ChevronRight } from 'lucide-react';

export interface GameCardProps {
  id: string;
  name: string;
  description?: string;
  icon: React.ReactNode;
  playersOnline: number;
  maxPlayers?: number;
  minBet?: number;
  maxBet?: number;
  onClick: (gameId: string) => void;
  variant?: 'default' | 'featured';
}

export const GameCard: React.FC<GameCardProps> = ({
  id,
  name,
  description,
  icon,
  playersOnline,
  maxPlayers = 100,
  minBet,
  maxBet,
  onClick,
  variant = 'default'
}) => {
  const isFeatured = variant === 'featured';

  return (
    <motion.div
      whileHover={{ scale: 1.05, translateY: -8 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(id)}
      className={`cursor-pointer rounded-xl border-2 transition-all overflow-hidden ${
        isFeatured
          ? 'border-yellow-400/50 bg-gradient-to-br from-[#1a1a2e]/90 to-[#16162a]/90 shadow-2xl shadow-yellow-400/20 col-span-1 sm:col-span-2'
          : 'border-[#2a2a4a] bg-gradient-to-br from-[#1a1a2e] to-[#16162a] shadow-lg'
      }`}
    >
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 pointer-events-none" />

      <div className={`relative p-6 sm:p-8 flex flex-col h-full ${isFeatured ? 'min-h-64' : 'min-h-48'}`}>
        {/* Icon */}
        <div className={`mb-4 inline-flex items-center justify-center rounded-lg ${
          isFeatured
            ? 'w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-amber-400/20'
            : 'w-12 h-12 bg-gradient-to-br from-blue-400/20 to-cyan-400/20'
        }`}>
          {React.cloneElement(icon as React.ReactElement, {
            className: `${isFeatured ? 'w-8 h-8' : 'w-6 h-6'} text-yellow-400`
          })}
        </div>

        {/* Title */}
        <h3 className={`font-bold mb-2 ${
          isFeatured
            ? 'text-2xl sm:text-3xl'
            : 'text-lg sm:text-xl'
        } text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-amber-400 neon-text`}>
          {name}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-xs sm:text-sm text-gray-400 mb-4 line-clamp-2">
            {description}
          </p>
        )}

        {/* Stats */}
        <div className={`space-y-3 mb-6 flex-grow ${isFeatured ? 'grid grid-cols-2 gap-3 space-y-0' : ''}`}>
          {/* Players Online */}
          <div className="flex items-center gap-2 p-2 rounded bg-gray-900/50 border border-gray-700">
            <Users className="w-4 h-4 text-green-400" />
            <div className="flex-1">
              <p className="text-xs text-gray-400">Players Online</p>
              <p className="text-sm font-bold text-green-400">{playersOnline}</p>
            </div>
          </div>

          {/* Bet Range */}
          {minBet !== undefined && maxBet !== undefined && (
            <div className="p-2 rounded bg-gray-900/50 border border-gray-700">
              <p className="text-xs text-gray-400">Bet Range</p>
              <p className="text-sm font-bold text-amber-400">${minBet}-${maxBet}</p>
            </div>
          )}

          {/* Max Players */}
          {isFeatured && maxPlayers && (
            <div className="p-2 rounded bg-gray-900/50 border border-gray-700">
              <p className="text-xs text-gray-400">Max Players</p>
              <p className="text-sm font-bold text-blue-400">{maxPlayers}</p>
            </div>
          )}
        </div>

        {/* Quick Join Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onClick(id)}
          className="w-full py-3 px-4 rounded-lg font-bold text-white transition-all flex items-center justify-between gap-2 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-500 hover:to-green-600 shadow-lg"
        >
          <span className="text-sm sm:text-base">Join Game</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>

        {/* Featured Badge */}
        {isFeatured && (
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400/30 to-amber-400/30 border border-yellow-400/50">
            <span className="text-xs font-bold text-yellow-300">Featured</span>
          </div>
        )}
      </div>

      {/* Hover Border Effect */}
      <motion.div
        className="absolute inset-0 rounded-xl border-2 border-transparent pointer-events-none"
        whileHover={{ borderColor: 'rgba(255, 215, 0, 0.5)' }}
      />
    </motion.div>
  );
};

// Game Card Grid Wrapper
export interface GameCardGridProps {
  games: GameCardProps[];
  onGameSelect: (gameId: string) => void;
}

export const GameCardGrid: React.FC<GameCardGridProps> = ({ games, onGameSelect }) => {
  // Separate featured games from regular games
  const featuredGames = games.filter(g => g.variant === 'featured');
  const regularGames = games.filter(g => g.variant !== 'featured');

  return (
    <div className="space-y-6">
      {/* Featured Games Section */}
      {featuredGames.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-400 mb-4">
            Featured Games
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredGames.map(game => (
              <GameCard
                key={game.id}
                {...game}
                onClick={onGameSelect}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Games Section */}
      {regularGames.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
            All Games
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {regularGames.map(game => (
              <GameCard
                key={game.id}
                {...game}
                onClick={onGameSelect}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
