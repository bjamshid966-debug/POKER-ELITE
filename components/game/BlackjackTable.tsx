'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBlackjackStore } from '@/store';
import { useAuthStore } from '@/store';
import { Heart, Diamond, Club, Spade } from 'lucide-react';

const CARD_SUITS: Record<string, React.ReactNode> = {
  hearts: <Heart className="w-4 h-4 text-red-500" />,
  diamonds: <Diamond className="w-4 h-4 text-red-500" />,
  clubs: <Club className="w-4 h-4 text-black" />,
  spades: <Spade className="w-4 h-4 text-black" />
};

interface BlackjackTableProps {
  tableId?: string;
}

export const BlackjackTable: React.FC<BlackjackTableProps> = ({ tableId: propTableId }) => {
  const { tables, currentTableId, joinTable, leaveTable, placeBet, hit, stand, doubleDown, startDealerTurn } = useBlackjackStore();
  const { currentUser } = useAuthStore();
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [betAmount, setBetAmount] = useState(25);
  const [showBettingModal, setShowBettingModal] = useState(false);

  const tableId = propTableId || currentTableId || 'bj-table-1';
  const table = tables.find(t => t.id === tableId);

  if (!table) return <div className="text-white">Table not found</div>;

  const playerInTable = table.players.find(p => p?.name === currentUser?.name);
  const currentPlayer = table.players[table.currentPlayerIndex];

  const handleJoinTable = (seatIndex: number) => {
    if (!currentUser) return;
    const success = joinTable(tableId, seatIndex);
    if (success) {
      setSelectedSeat(seatIndex);
      setShowBettingModal(true);
    }
  };

  const handlePlaceBet = () => {
    if (!currentUser) return;
    placeBet(tableId, betAmount);
    setShowBettingModal(false);
  };

  const handleLeaveTable = () => {
    leaveTable(tableId);
    setSelectedSeat(null);
  };

  const isCurrentPlayerTurn = currentPlayer?.name === currentUser?.name;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-[#1a1a2e] to-[#16162a] border-2 border-[#2a2a4a] rounded-xl shadow-2xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-amber-400 neon-text">
          {table.name}
        </h2>
        <div className="mt-2 text-sm text-gray-400">
          <span className="mr-4">Min: ${table.minBet}</span>
          <span>Max: ${table.maxBet}</span>
        </div>
      </div>

      {/* Poker Table */}
      <div className="poker-table rounded-full w-full aspect-video flex items-center justify-center relative mb-8 p-8">
        {/* Dealer Area */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-center">
          <p className="text-sm text-gray-300 mb-3 font-mono">DEALER</p>
          <div className="flex gap-2 justify-center mb-2">
            {table.dealer.cards.slice(0, 5).map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, rotateY: 180 }}
                animate={{ opacity: 1, rotateY: 0 }}
                className="playing-card"
              >
                {card.faceUp ? (
                  <div className="text-center text-xs font-bold">
                    <div>{card.rank}</div>
                    <div className="text-lg">{CARD_SUITS[card.suit]}</div>
                  </div>
                ) : (
                  <div className="playing-card-back" />
                )}
              </motion.div>
            ))}
          </div>
          <p className="text-sm font-bold text-yellow-300">
            {table.stage === 'dealer' || table.stage === 'finished' ? `Value: ${table.dealer.value}` : '?'}
          </p>
        </div>

        {/* Player Seats */}
        <div className="w-full h-full flex items-center justify-around relative">
          {table.players.map((player, seatIndex) => {
            const seatPositions = [
              'top-1/2 left-8 -translate-y-1/2',
              'top-1/3 left-1/4 -translate-y-1/2',
              'top-1/3 right-1/4 -translate-y-1/2',
              'top-1/2 right-8 -translate-y-1/2',
              'bottom-8 left-1/2 -translate-x-1/2'
            ];

            return (
              <div
                key={seatIndex}
                className={`absolute ${seatPositions[seatIndex]} text-center`}
              >
                {player ? (
                  <div className={`p-4 rounded-lg border-2 ${isCurrentPlayerTurn ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-600 bg-gray-900/50'}`}>
                    <p className="text-xs text-gray-300 mb-2">{player.name}</p>
                    <div className="flex gap-1 justify-center mb-2">
                      {player.hands[0].cards.slice(0, 5).map((card, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="playing-card text-xs"
                        >
                          <div>
                            <div className="text-xs">{card.rank}</div>
                            <div>{CARD_SUITS[card.suit]}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <p className="text-xs font-bold text-blue-300 mb-2">
                      Value: {player.hands[0].value}
                    </p>
                    {player.hands[0].isBusted && (
                      <p className="text-xs text-red-400 font-bold">BUST</p>
                    )}
                    {player.hands[0].isBlackjack && table.stage === 'playing' && (
                      <p className="text-xs text-green-400 font-bold">BLACKJACK!</p>
                    )}
                    <p className="text-xs text-gray-400 mt-2">Chips: ${player.chips}</p>
                    <p className="text-xs text-amber-300 font-bold">Bet: ${player.currentBet}</p>
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleJoinTable(seatIndex)}
                    disabled={!currentUser || playerInTable !== undefined}
                    className="p-4 rounded-lg border-2 border-dashed border-gray-600 hover:border-green-500 text-gray-400 hover:text-green-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <p className="text-xs">Seat {seatIndex + 1}</p>
                    <p className="text-xs mt-1">Click to Join</p>
                  </motion.button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Area */}
      {playerInTable && (
        <div className="bg-black/50 rounded-lg p-6 border border-gray-700">
          {/* Betting Phase */}
          {table.stage === 'betting' && playerInTable.currentBet === 0 && (
            <div className="space-y-4">
              <p className="text-center text-yellow-300 font-bold mb-4">Place Your Bet</p>
              <div className="flex gap-2 flex-wrap justify-center">
                {[10, 25, 50, 100, 250, 500].map(amount => (
                  <button
                    key={amount}
                    onClick={() => setBetAmount(amount)}
                    disabled={amount > (currentUser?.balance || 0)}
                    className={`py-2 px-4 rounded font-bold text-sm transition-all ${
                      betAmount === amount
                        ? 'bg-green-600 text-white border border-green-400'
                        : amount > (currentUser?.balance || 0)
                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                        : 'bg-gray-700 text-gray-300 border border-gray-600 hover:border-green-400'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-2">Selected: ${betAmount}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => placeBet(tableId, betAmount)}
                  disabled={betAmount > (currentUser?.balance || 0) || betAmount < table.minBet || betAmount > table.maxBet}
                  className="px-8 py-3 rounded-lg font-bold bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Place Bet
                </motion.button>
              </div>
            </div>
          )}

          {/* Playing Phase */}
          {table.stage === 'playing' && isCurrentPlayerTurn && !playerInTable.hands[0].isBusted && (
            <div className="space-y-4">
              <p className="text-center text-yellow-300 font-bold mb-4">Your Turn</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => hit(tableId)}
                  className="py-3 px-4 rounded-lg font-bold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white"
                >
                  Hit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => stand(tableId)}
                  className="py-3 px-4 rounded-lg font-bold bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white"
                >
                  Stand
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => doubleDown(tableId)}
                  disabled={playerInTable.hands[0].cards.length !== 2 || playerInTable.chips < playerInTable.currentBet}
                  className="py-3 px-4 rounded-lg font-bold bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Double
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => stand(tableId)}
                  className="py-3 px-4 rounded-lg font-bold bg-gray-700 hover:bg-gray-600 text-white"
                >
                  Surrender
                </motion.button>
              </div>
            </div>
          )}

          {/* Game Over / Waiting */}
          {(table.stage === 'finished' || (table.stage === 'betting' && playerInTable.currentBet > 0)) && (
            <div className="space-y-4 text-center">
              {table.stage === 'finished' && (
                <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500 mb-4">
                  <p className="text-sm text-green-300 font-bold">
                    {playerInTable.hands[0].isBusted
                      ? 'BUST - You Lose'
                      : playerInTable.hands[0].value > table.dealer.value
                      ? 'YOU WIN!'
                      : playerInTable.hands[0].value === table.dealer.value
                      ? 'PUSH'
                      : 'DEALER WINS'}
                  </p>
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLeaveTable}
                className="px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white"
              >
                Leave Table
              </motion.button>
            </div>
          )}

          {/* Other Players Waiting */}
          {table.stage === 'betting' && playerInTable.currentBet === 0 && (
            <p className="text-sm text-gray-400 text-center">Waiting for bets...</p>
          )}
        </div>
      )}

      {/* Spectator Mode / Join Prompt */}
      {!playerInTable && (
        <div className="text-center p-6 bg-black/50 rounded-lg border border-gray-700">
          {currentUser ? (
            <p className="text-gray-300">Select a seat above to join the game</p>
          ) : (
            <p className="text-gray-300">Please log in to play</p>
          )}
        </div>
      )}

      {/* Table Info */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3 bg-gray-900/50 rounded border border-gray-700 text-center">
          <p className="text-xs text-gray-400 mb-1">Players</p>
          <p className="text-lg font-bold text-gray-300">
            {table.players.filter(p => p !== null).length}/5
          </p>
        </div>
        <div className="p-3 bg-gray-900/50 rounded border border-gray-700 text-center">
          <p className="text-xs text-gray-400 mb-1">Stage</p>
          <p className="text-lg font-bold text-blue-400 capitalize">{table.stage}</p>
        </div>
        <div className="p-3 bg-gray-900/50 rounded border border-gray-700 text-center">
          <p className="text-xs text-gray-400 mb-1">Your Balance</p>
          <p className="text-lg font-bold text-yellow-400">${currentUser?.balance || 0}</p>
        </div>
        <div className="p-3 bg-gray-900/50 rounded border border-gray-700 text-center">
          <p className="text-xs text-gray-400 mb-1">Cards in Deck</p>
          <p className="text-lg font-bold text-gray-300">{table.deck.length}</p>
        </div>
      </div>
    </div>
  );
};
