'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Slider from '@radix-ui/react-slider';
import { Player, PokerTable as PokerTableType } from '@/types';

interface ActionPanelProps {
  player: Player | null | undefined;
  table: PokerTableType | undefined;
  isActive: boolean;
  onAction: (action: string, amount?: number) => void;
  disabled?: boolean;
}

export function ActionPanel({ player, table, isActive, onAction, disabled }: ActionPanelProps) {
  const [showRaiseSlider, setShowRaiseSlider] = useState(false);
  const [raiseAmount, setRaiseAmount] = useState(0);
  const [showAllIn, setShowAllIn] = useState(false);

  if (!player || !table || !isActive) {
    return null;
  }

  const callAmount = table.currentBet - player.currentBet;
  const minRaise = table.currentBet + table.minRaise;
  const maxRaise = player.chips + player.currentBet;
  const canCheck = callAmount === 0;

  const handleBetClick = () => {
    setRaiseAmount(minRaise);
    setShowRaiseSlider(true);
  };

  const handleRaise = () => {
    setShowRaiseSlider(false);
    onAction('raise', raiseAmount);
  };

  const handleAllIn = () => {
    setShowAllIn(false);
    onAction('all-in');
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 50, opacity: 0 }}
      className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col gap-2 z-50"
    >
      {showRaiseSlider && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/90 p-4 rounded-lg border border-yellow-500/50"
        >
          <div className="text-white text-center mb-2">
            <span className="text-neon-green text-xl font-bold">
              ${raiseAmount.toLocaleString()}
            </span>
          </div>
          <Slider.Root
            className="relative flex items-center select-none touch-none w-64 h-5"
            value={[raiseAmount]}
            onValueChange={(value) => setRaiseAmount(value[0])}
            max={maxRaise}
            min={minRaise}
            step={table.bigBlind}
          >
            <Slider.Track className="bg-gray-700 relative grow rounded-full h-2">
              <Slider.Range className="absolute bg-gradient-to-r from-green-500 to-green-400 rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb className="block w-5 h-5 bg-yellow-400 rounded-full shadow-lg hover:bg-yellow-300 focus:outline-none cursor-pointer" />
          </Slider.Root>
          <div className="flex justify-between mt-1 text-xs text-gray-400">
            <span>${minRaise}</span>
            <span>${maxRaise}</span>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setShowRaiseSlider(false)}
              className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleRaise}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-lg font-bold hover:from-green-500 hover:to-green-400 transition-all"
            >
              Confirm
            </button>
          </div>
        </motion.div>
      )}

      {showAllIn && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/90 p-4 rounded-lg border border-red-500/50 text-center"
        >
          <div className="text-white mb-2">
            Go all-in for
            <span className="text-neon-red font-bold block text-2xl">
              ${player.chips.toLocaleString()}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAllIn(false)}
              className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleAllIn}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg font-bold hover:from-red-500 hover:to-red-400 transition-all"
            >
              ALL IN!
            </button>
          </div>
        </motion.div>
      )}

      <div className="flex gap-3 bg-black/90 p-4 rounded-xl border border-yellow-500/30 backdrop-blur-sm">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAction('fold')}
          disabled={disabled}
          className="action-fold"
        >
          FOLD
        </motion.button>

        {canCheck ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAction('check')}
            disabled={disabled}
            className="action-check"
          >
            CHECK
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAction('call')}
            disabled={disabled}
            className="action-check flex flex-col"
          >
            <span>CALL</span>
            <span className="text-xs opacity-80">${Math.min(callAmount, player.chips)}</span>
          </motion.button>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBetClick}
          disabled={disabled || player.chips <= callAmount}
          className="action-raise flex flex-col"
        >
          <span>{table.currentBet > 0 ? 'RAISE' : 'BET'}</span>
          <span className="text-xs opacity-80">min ${minRaise}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAllIn(true)}
          disabled={disabled || player.chips === 0}
          className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-red-700 to-orange-600 hover:from-red-600 hover:to-orange-500 transition-all shadow-lg"
        >
          ALL IN
        </motion.button>
      </div>
    </motion.div>
  );
}

interface GameLogProps {
  logs: string[];
  maxLines?: number;
}

export function GameLog({ logs, maxLines = 10 }: GameLogProps) {
  if (logs.length === 0) return null;

  return (
    <div className="absolute bottom-24 left-4 w-80 max-h-48 overflow-y-auto bg-black/60 backdrop-blur-sm rounded-lg border border-gray-700 scrollbar-hide">
      <div className="text-xs text-gray-400 px-2 py-1 border-b border-gray-700">
        Game Log
      </div>
      <div className="p-2 space-y-0.5">
        {logs.slice(-maxLines).map((log, i) => (
          <div key={i} className="text-xs text-gray-300 font-mono">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}
