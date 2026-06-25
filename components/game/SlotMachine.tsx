'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSlotsStore } from '@/store';
import { Zap, Gem, Cherry, Banana, Bell, Coins, Sparkles } from 'lucide-react';

type SymbolIcon = {
  [key: string]: React.ReactNode;
};

const SYMBOL_ICONS: SymbolIcon = {
  seven: <span className="text-4xl font-bold text-yellow-400">7</span>,
  crystal: <Gem className="w-8 h-8 text-cyan-400" />,
  cherry: <Cherry className="w-8 h-8 text-red-500" />,
  banana: <Banana className="w-8 h-8 text-yellow-500" />,
  bell: <Bell className="w-8 h-8 text-amber-300" />,
  bar: <span className="text-3xl font-bold text-purple-400">|||</span>,
  wild: <Sparkles className="w-8 h-8 text-fuchsia-400" />,
  star: <Zap className="w-8 h-8 text-yellow-300" />
};

export const SlotMachine: React.FC<{ machineId: string }> = ({ machineId }) => {
  const {
    machines,
    spin,
    setBet,
    setPaylines,
    setCurrentMachine
  } = useSlotsStore();

  const machine = machines.find(m => m.config.id === machineId);
  const [spinInProgress, setSpinInProgress] = useState(false);

  if (!machine) return <div>Machine not found</div>;

  const handleSpin = () => {
    if (spinInProgress) return;
    setSpinInProgress(true);
    spin(machineId);
    setTimeout(() => setSpinInProgress(false), 2100);
  };

  const handleBetChange = (amount: number) => {
    setBet(machineId, amount);
  };

  const handlePaylineChange = (lines: number) => {
    setPaylines(machineId, lines);
  };

  const totalBet = machine.currentBet * machine.selectedPaylines;

  return (
    <div className="w-full max-w-sm mx-auto p-6 bg-gradient-to-br from-[#1a1a2e] to-[#16162a] border-2 border-[#2a2a4a] rounded-xl shadow-2xl neon-border">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-amber-400 neon-text">
          {machine.config.name}
        </h2>
      </div>

      {/* Reels */}
      <div className="flex gap-4 justify-center mb-8 bg-black/50 p-4 rounded-lg border border-yellow-600/50">
        {machine.currentSymbols.map((reel, reelIndex) => (
          <motion.div
            key={reelIndex}
            className="slot-reel w-24 h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded border-4 border-yellow-600 flex flex-col items-center justify-center gap-2 overflow-hidden relative"
            animate={
              machine.reelsSpinning[reelIndex]
                ? { y: [-200, 0] }
                : {}
            }
            transition={{
              duration: 1.8,
              ease: 'easeOut',
              repeat: machine.reelsSpinning[reelIndex] ? Infinity : 0
            }}
          >
            {/* Top symbol (for rolling effect) */}
            <div className="text-2xl text-yellow-300 mb-2 opacity-50">
              {SYMBOL_ICONS[reel[0]]}
            </div>

            {/* Main symbol */}
            <motion.div
              className="text-4xl text-yellow-300 drop-shadow-lg"
              animate={machine.winningLines.includes(reelIndex) && machine.lastWin > 0 ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5, repeat: 2 }}
            >
              {SYMBOL_ICONS[reel[1]]}
            </motion.div>

            {/* Bottom symbol (for rolling effect) */}
            <div className="text-2xl text-yellow-300 mt-2 opacity-50">
              {SYMBOL_ICONS[reel[2]]}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Win Display */}
      <AnimatePresence>
        {machine.lastWin > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 p-4 bg-gradient-to-r from-green-500/30 to-emerald-500/30 border border-green-500 rounded-lg text-center animate-winner"
          >
            <p className="text-sm text-gray-300 mb-1">WIN!</p>
            <p className="text-3xl font-bold text-green-400 neon-text">
              +${machine.lastWin}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Paylines Display */}
      <div className="mb-6 p-3 bg-gray-900/50 rounded-lg border border-blue-600/30">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-blue-300 font-mono">Paylines</span>
          <span className="text-lg font-bold text-blue-400">{machine.selectedPaylines}</span>
        </div>
        <div className="flex gap-2">
          {[1, 3, 5].map(lines => (
            <button
              key={lines}
              onClick={() => handlePaylineChange(lines)}
              className={`flex-1 py-2 px-2 rounded text-xs font-bold transition-all ${
                machine.selectedPaylines === lines
                  ? 'bg-blue-600 text-white border border-blue-400'
                  : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-blue-400'
              }`}
            >
              {lines}
            </button>
          ))}
        </div>
      </div>

      {/* Bet Controls */}
      <div className="mb-6 p-3 bg-gray-900/50 rounded-lg border border-amber-600/30">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-amber-300 font-mono">Bet per Line</span>
          <span className="text-lg font-bold text-amber-400">${machine.currentBet}</span>
        </div>
        <div className="flex gap-2">
          {[1, 5, 10, 50].map(bet => (
            <button
              key={bet}
              onClick={() => handleBetChange(bet)}
              disabled={bet > machine.config.maxBet}
              className={`flex-1 py-2 px-2 rounded text-xs font-bold transition-all ${
                machine.currentBet === bet
                  ? 'bg-amber-600 text-white border border-amber-400'
                  : bet > machine.config.maxBet
                  ? 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
                  : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-amber-400'
              }`}
            >
              ${bet}
            </button>
          ))}
        </div>
      </div>

      {/* Total Bet Display */}
      <div className="mb-6 p-3 bg-black/50 rounded-lg border border-purple-600/50 text-center">
        <p className="text-xs text-purple-300 mb-1">Total Bet</p>
        <p className="text-2xl font-bold text-purple-400">${totalBet}</p>
      </div>

      {/* Spin Button */}
      <motion.button
        onClick={handleSpin}
        disabled={spinInProgress}
        whileHover={{ scale: spinInProgress ? 1 : 1.05 }}
        whileTap={{ scale: spinInProgress ? 1 : 0.95 }}
        className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all ${
          spinInProgress
            ? 'bg-gradient-to-r from-red-700 to-red-900 text-white cursor-not-allowed opacity-70'
            : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg hover:shadow-xl'
        }`}
      >
        {spinInProgress ? 'SPINNING...' : 'SPIN'}
      </motion.button>

      {/* Machine Info */}
      <div className="mt-6 p-3 bg-gray-900/30 rounded text-xs text-gray-400 space-y-1 border border-gray-700">
        <div className="flex justify-between">
          <span>Min Bet:</span>
          <span className="text-gray-300">${machine.config.minBet}</span>
        </div>
        <div className="flex justify-between">
          <span>Max Bet:</span>
          <span className="text-gray-300">${machine.config.maxBet}</span>
        </div>
        <div className="flex justify-between">
          <span>Reels:</span>
          <span className="text-gray-300">{machine.config.reels}</span>
        </div>
      </div>
    </div>
  );
};
