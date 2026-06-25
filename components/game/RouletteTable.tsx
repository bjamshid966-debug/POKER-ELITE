'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouletteStore, ROULETTE_NUMBERS, RED_NUMBERS } from '@/store';
import { RotateCcw, Trash2 } from 'lucide-react';

type BetType = 'number' | 'red' | 'black' | 'even' | 'odd' | 'low' | 'high' | 'dozen' | 'column';

export const RouletteTable: React.FC = () => {
  const { state, placeBet, clearBets, spin } = useRouletteStore();
  const [selectedBetType, setSelectedBetType] = useState<BetType>('number');
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [betAmount, setBetAmount] = useState(10);
  const [spinning, setSpinning] = useState(false);

  const handlePlaceBet = () => {
    if (selectedBetType === 'number' && selectedNumber !== null) {
      placeBet({
        type: 'number',
        value: selectedNumber,
        amount: betAmount,
        payout: 35
      });
    } else if (['red', 'black', 'even', 'odd', 'low', 'high'].includes(selectedBetType)) {
      placeBet({
        type: selectedBetType as BetType,
        value: 0,
        amount: betAmount,
        payout: 1
      });
    } else if (['dozen', 'column'].includes(selectedBetType) && selectedNumber !== null) {
      placeBet({
        type: selectedBetType as BetType,
        value: selectedNumber,
        amount: betAmount,
        payout: 2
      });
    }
  };

  const handleSpin = () => {
    if (state.bets.length === 0 || spinning) return;
    setSpinning(true);
    spin();
    setTimeout(() => setSpinning(false), 3100);
  };

  const isRed = (num: number) => RED_NUMBERS.includes(num);

  const totalBets = state.bets.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-gradient-to-br from-[#1a1a2e] to-[#16162a] border-2 border-[#2a2a4a] rounded-xl shadow-2xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-amber-400 neon-text">
          ROULETTE
        </h2>
        <p className="text-sm text-gray-400 mt-2">European Wheel (0-36)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wheel and Results Section */}
        <div className="lg:col-span-2">
          {/* Wheel */}
          <div className="flex justify-center mb-8">
            <motion.div
              animate={spinning ? { rotate: 720 } : { rotate: 0 }}
              transition={{ duration: 3, ease: 'easeOut' }}
              className="roulette-wheel w-56 h-56 relative flex items-center justify-center shadow-2xl"
            >
              {/* Numbers on wheel */}
              {ROULETTE_NUMBERS.map((num, index) => {
                const angle = (index / 37) * 360;
                const isNumberRed = isRed(num);
                return (
                  <div
                    key={num}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-110px)`,
                    }}
                  />
                );
              })}

              {/* Center circle */}
              <div className="absolute w-12 h-12 bg-gray-800 rounded-full border-4 border-yellow-600 flex items-center justify-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full" />
              </div>

              {/* Ball indicator */}
              <motion.div
                className="absolute w-3 h-3 bg-white rounded-full shadow-lg"
                style={{
                  top: '0%',
                  left: '50%',
                  marginLeft: '-6px',
                  marginTop: '10px'
                }}
              />
            </motion.div>
          </div>

          {/* Result Display */}
          <AnimatePresence>
            {state.winningNumber !== null && !spinning && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-6 p-4 bg-gradient-to-r from-green-500/30 to-emerald-500/30 border border-green-500 rounded-lg animate-winner"
              >
                <p className="text-sm text-gray-300 mb-2">WINNING NUMBER</p>
                <div
                  className={`inline-block w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white border-2 ${
                    state.winningNumber === 0
                      ? 'bg-green-600 border-green-400'
                      : isRed(state.winningNumber)
                      ? 'bg-red-600 border-red-400'
                      : 'bg-gray-900 border-gray-400'
                  }`}
                >
                  {state.winningNumber}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Recent History */}
          {state.history.length > 0 && (
            <div className="mb-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400 mb-3 font-mono">Recent Results</p>
              <div className="flex gap-2 flex-wrap">
                {state.history.slice(0, 10).map((num, idx) => (
                  <div
                    key={idx}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border ${
                      num === 0
                        ? 'bg-green-600/20 border-green-500 text-green-400'
                        : isRed(num)
                        ? 'bg-red-600/20 border-red-500 text-red-400'
                        : 'bg-gray-700/50 border-gray-500 text-gray-300'
                    }`}
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Betting Section */}
        <div className="space-y-4">
          {/* Bet Type Selection */}
          <div className="p-4 bg-gray-900/50 rounded-lg border border-blue-600/30">
            <p className="text-xs text-blue-300 font-mono mb-3">Bet Type</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { type: 'number' as BetType, label: 'Number' },
                { type: 'red' as BetType, label: 'Red' },
                { type: 'black' as BetType, label: 'Black' },
                { type: 'even' as BetType, label: 'Even' },
                { type: 'odd' as BetType, label: 'Odd' },
                { type: 'low' as BetType, label: '1-18' },
                { type: 'high' as BetType, label: '19-36' },
                { type: 'dozen' as BetType, label: 'Dozen' }
              ].map(({ type, label }) => (
                <button
                  key={type}
                  onClick={() => {
                    setSelectedBetType(type);
                    if (type !== 'number' && type !== 'dozen' && type !== 'column') {
                      setSelectedNumber(null);
                    }
                  }}
                  className={`py-2 px-2 rounded text-xs font-bold transition-all ${
                    selectedBetType === type
                      ? 'bg-blue-600 text-white border border-blue-400'
                      : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-blue-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Number Selection */}
          {(selectedBetType === 'number' || selectedBetType === 'dozen') && (
            <div className="p-4 bg-gray-900/50 rounded-lg border border-purple-600/30">
              <p className="text-xs text-purple-300 font-mono mb-3">
                {selectedBetType === 'dozen' ? 'Select Dozen' : 'Select Number'}
              </p>
              <div className="grid grid-cols-6 gap-1 max-h-48 overflow-y-auto">
                {selectedBetType === 'dozen' ? (
                  [1, 2, 3].map(dozen => (
                    <button
                      key={dozen}
                      onClick={() => setSelectedNumber(dozen)}
                      className={`py-2 rounded text-xs font-bold transition-all ${
                        selectedNumber === dozen
                          ? 'bg-purple-600 text-white border border-purple-400'
                          : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-purple-400'
                      }`}
                    >
                      {dozen}
                    </button>
                  ))
                ) : (
                  [0, ...ROULETTE_NUMBERS.slice(1)].map(num => (
                    <button
                      key={num}
                      onClick={() => setSelectedNumber(num)}
                      className={`py-1 rounded text-xs font-bold transition-all ${
                        selectedNumber === num
                          ? 'bg-purple-600 text-white border border-purple-400'
                          : num === 0
                          ? 'bg-green-600/50 text-white border border-green-500 hover:border-purple-400'
                          : isRed(num)
                          ? 'bg-red-600/50 text-white border border-red-500 hover:border-purple-400'
                          : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-purple-400'
                      }`}
                    >
                      {num}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Bet Amount */}
          <div className="p-4 bg-gray-900/50 rounded-lg border border-amber-600/30">
            <p className="text-xs text-amber-300 font-mono mb-3">Bet Amount</p>
            <div className="flex gap-2 mb-3">
              {[10, 25, 50, 100].map(amount => (
                <button
                  key={amount}
                  onClick={() => setBetAmount(amount)}
                  className={`flex-1 py-2 rounded text-xs font-bold transition-all ${
                    betAmount === amount
                      ? 'bg-amber-600 text-white border border-amber-400'
                      : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-amber-400'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
            <input
              type="range"
              min="1"
              max="500"
              value={betAmount}
              onChange={(e) => setBetAmount(parseInt(e.target.value))}
              className="w-full"
            />
            <p className="text-sm text-amber-400 mt-2 font-bold">${betAmount}</p>
          </div>

          {/* Place Bet Button */}
          <button
            onClick={handlePlaceBet}
            disabled={selectedBetType === 'number' && selectedNumber === null}
            className="w-full py-3 px-4 rounded-lg font-bold bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Place Bet ${betAmount}
          </button>

          {/* Total Bets */}
          <div className="p-4 bg-black/50 rounded-lg border border-purple-600/50 text-center">
            <p className="text-xs text-purple-300 mb-2">Total Bets</p>
            <p className="text-2xl font-bold text-purple-400">${totalBets}</p>
            <p className="text-xs text-gray-400 mt-2">{state.bets.length} bet{state.bets.length !== 1 ? 's' : ''}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <motion.button
              onClick={handleSpin}
              disabled={state.bets.length === 0 || spinning}
              whileHover={{ scale: !spinning && state.bets.length > 0 ? 1.05 : 1 }}
              whileTap={{ scale: !spinning && state.bets.length > 0 ? 0.95 : 1 }}
              className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
                spinning || state.bets.length === 0
                  ? 'bg-gradient-to-r from-red-700 to-red-900 text-white cursor-not-allowed opacity-70'
                  : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg'
              }`}
            >
              {spinning ? 'SPINNING' : 'SPIN'}
            </motion.button>

            <button
              onClick={clearBets}
              disabled={state.bets.length === 0 || spinning}
              className="py-3 px-4 rounded-lg font-bold bg-gray-700 hover:bg-gray-600 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setSelectedNumber(null);
                setBetAmount(10);
              }}
              className="py-3 px-4 rounded-lg font-bold bg-gray-700 hover:bg-gray-600 text-white transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
