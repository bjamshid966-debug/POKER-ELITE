'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store';
import { Header } from '@/components/layout/Header';
import { GameCardGrid, GameCard } from '@/components/game/GameCard';

export default function CasinoPage() {
  const currentUser = useAuthStore(state => state.currentUser);
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Please sign in to play casino games</p>
      </div>
    );
  }

  const games = [
    { id: 'slots', name: 'Lucky Seven Slots', icon: '🎰', players: 2341, minBet: 1, link: '/casino/slots' },
    { id: 'roulette', name: 'European Roulette', icon: '🎡', players: 567, minBet: 5, link: '/casino/roulette' },
    { id: 'blackjack', name: 'Classic Blackjack', icon: '🃏', players: 892, minBet: 5, link: '/casino/blackjack' },
    { id: 'craps', name: 'Craps', icon: '🎲', players: 234, minBet: 10, link: '/casino' },
    { id: 'baccarat', name: 'Baccarat', icon: '💎', players: 345, minBet: 25, link: '/casino' },
    { id: 'poker3card', name: 'Three Card Poker', icon: '♠️', players: 156, minBet: 10, link: '/casino' },
  ];

  const featuredGames = [
    { id: 'slots', name: 'Lucky Seven Slots', icon: '🎰', players: 2341, minBet: 1, featured: true, link: '/casino/slots' },
  ];

  return (
    <div className="min-h-screen bg-[#050510]">
      <Header />

      <div className="pt-24 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Casino Games
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Experience the thrill of Vegas with our premium selection of casino games
            </p>
          </motion.div>

          {/* Balance Display */}
          <div className="flex justify-center mb-8">
            <div className="bg-black/40 border border-yellow-500/30 rounded-lg px-6 py-3">
              <span className="text-gray-400">Your Balance: </span>
              <span className="text-neon-green font-bold text-xl">${currentUser.balance.toLocaleString()}</span>
            </div>
          </div>

          {/* Featured Games */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Featured Games</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredGames.map((game, i) => (
                <motion.a
                  key={game.id}
                  href={game.link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl hover:border-yellow-400 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{game.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold">{game.name}</h3>
                      <p className="text-gray-400 text-sm">{game.players.toLocaleString()} playing now</p>
                      <p className="text-yellow-400 text-sm mt-1">Min bet: ${game.minBet}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* All Games */}
          <div>
            <h2 className="text-2xl font-bold mb-6">All Games</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {games.map((game, i) => (
                <motion.a
                  key={game.id}
                  href={game.link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 bg-black/40 border border-white/10 rounded-xl hover:border-yellow-500/50 transition-all flex items-center gap-3"
                >
                  <div className="text-3xl">{game.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold">{game.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-gray-400 text-sm">${game.minBet} min</p>
                      <p className="text-green-400 text-sm flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        {game.players}
                      </p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Promo Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 p-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl"
          >
            <div className="text-center">
              <h3 className="text-xl font-bold text-yellow-400 mb-2">First Deposit Bonus</h3>
              <p className="text-gray-300 text-2xl font-bold mb-2">Get 100% up to $500</p>
              <p className="text-gray-400 text-sm">Double your first deposit and start playing with extra cash!</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
