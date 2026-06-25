'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore, usePokerStore } from '@/store';
import { Header } from '@/components/layout/Header';
import { PokerTable } from '@/components/game/PokerTable';
import { ActionPanel, GameLog } from '@/components/game/ActionPanel';
import { SmartHelper } from '@/components/tutorial/SmartHelper';
import { usePokerEngine, useAutoStart } from '@/hooks/usePokerEngine';

export default function PokerPage() {
  const currentUser = useAuthStore(state => state.currentUser);
  const { tables, joinTable, startGame, setCurrentTable } = usePokerStore();
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [showHelper, setShowHelper] = useState(false);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Please sign in to play poker</p>
      </div>
    );
  }

  const handleSeatClick = (seatIndex: number) => {
    if (selectedTableId) {
      joinTable(selectedTableId, seatIndex);
    }
  };

  return (
    <div className="min-h-screen bg-[#050510]">
      <Header />

      <div className="pt-20 px-4 pb-8">
        {!selectedTableId ? (
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center">
              Choose a <span className="text-yellow-400">Table</span>
            </h1>

            <div className="grid md:grid-cols-3 gap-6">
              {tables.map((table) => {
                const playerCount = table.players.filter(p => p !== null).length;

                return (
                  <motion.button
                    key={table.id}
                    onClick={() => {
                      setSelectedTableId(table.id);
                      setCurrentTable(table.id);
                    }}
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-black/40 border border-white/10 rounded-xl hover:border-yellow-500/50 text-left transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold">{table.name}</h3>
                      <span className={`px-2 py-1 rounded text-xs ${
                        table.status === 'open'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {table.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-400">
                      <p>
                        Blinds: <span className="text-yellow-400">${table.smallBlind}/${table.bigBlind}</span>
                      </p>
                      <p>
                        Buy-in: ${table.minBuyIn} - ${table.maxBuyIn}
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        {playerCount}/9 Players
                      </p>
                    </div>

                    <div className="mt-4 flex gap-1">
                      {Array(9).fill(0).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-full ${
                            table.players[i] ? 'bg-green-500' : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ) : <PokerLobby tableId={selectedTableId} onLeave={() => setSelectedTableId(null)} showHelper={showHelper} setShowHelper={setShowHelper} />}
      </div>
    </div>
  );
}

function PokerLobby({
  tableId,
  onLeave,
  showHelper,
  setShowHelper
}: {
  tableId: string;
  onLeave: () => void;
  showHelper: boolean;
  setShowHelper: (v: boolean) => void;
}) {
  const table = usePokerStore(state => state.tables.find(t => t.id === tableId));
  const {
    startGame,
    playerAction,
    leaveTable
  } = usePokerStore();

  const currentUser = useAuthStore(state => state.currentUser);
  const myPlayer = table?.players.find(p => p?.userId === currentUser?.id);
  const isCurrentPlayer = table && table.players[table.currentPlayerIndex]?.userId === currentUser?.id;

  useAutoStart(tableId);

  const handleAction = (action: string, amount?: number) => {
    if (!myPlayer) return;
    playerAction(tableId, myPlayer.id, action, amount);
  };

  const handleLeaveTable = () => {
    if (myPlayer) {
      leaveTable(tableId, myPlayer.id);
    }
    onLeave();
  };

  if (!table) {
    return <div>Table not found</div>;
  }

  return (
    <div className="relative max-w-7xl mx-auto">
      {/* Table Info */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold">{table.name}</h2>
          <p className="text-gray-400 text-sm">
            Blinds: ${table.smallBlind}/${table.bigBlind}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowHelper(!showHelper)}
            className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-lg text-blue-400 hover:bg-blue-600/30 transition-all"
          >
            {showHelper ? 'Hide Helper' : 'Show Helper'}
          </button>

          {!myPlayer && table.stage === 'waiting' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => startGame(tableId)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg font-bold"
            >
              Start Game
            </motion.button>
          )}

          <button
            onClick={handleLeaveTable}
            className="px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-600/30"
          >
            Leave Table
          </button>
        </div>
      </div>

      {table.status === 'maintenance' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="text-center p-8 border border-yellow-500/50 rounded-lg">
            <p className="text-yellow-500 text-xl font-bold mb-2">Attention!</p>
            <p className="text-white">
              This table is temporarily closed for maintenance.
              <br />Your bets have been saved. Please select another table.
            </p>
          </div>
        </div>
      )}

      <PokerTable table={table} onSeatClick={(idx) => usePokerStore.getState().joinTable(tableId, idx)} />

      <GameLog logs={table.gameLog} />

      {isCurrentPlayer && table.stage !== 'waiting' && table.stage !== 'finished' && (
        <ActionPanel
          player={table.players[table.currentPlayerIndex]}
          table={table}
          isActive={true}
          onAction={handleAction}
        />
      )}

      {showHelper && <SmartHelper isVisible={showHelper} onClose={() => setShowHelper(false)} />}
    </div>
  );
}
