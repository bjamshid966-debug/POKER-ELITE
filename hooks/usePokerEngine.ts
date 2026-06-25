import { useEffect, useCallback, useState } from 'react';
import { usePokerStore, useAuthStore } from '@/store';
import { PokerTable, Player, HandEvaluation } from '@/types';

export const usePokerEngine = (tableId: string) => {
  const { tables, playerAction, startGame, joinTable, leaveTable, processBotActions, setCurrentTable } = usePokerStore();
  const currentUser = useAuthStore(state => state.currentUser);

  const table = tables.find(t => t.id === tableId);
  const isCurrentPlayer = table && currentUser &&
    table.players[table.currentPlayerIndex]?.userId === currentUser.id;

  const currentPlayer = table ? table.players[table.currentPlayerIndex] : null;
  const myPlayer = table?.players.find(p => p?.userId === currentUser?.id);

  useEffect(() => {
    if (tableId) {
      setCurrentTable(tableId);
    }
  }, [tableId, setCurrentTable]);

  useEffect(() => {
    if (table && table.stage !== 'waiting' && table.stage !== 'finished') {
      const player = table.players[table.currentPlayerIndex];
      if (player?.isBot && !player.isFolded && table.status === 'open') {
        const timeout = setTimeout(() => {
          processBotActions(tableId);
        }, 1500);
        return () => clearTimeout(timeout);
      }
    }
  }, [table?.currentPlayerIndex, table?.stage, tableId, processBotActions]);

  const getPlayerHand = useCallback((player: Player | null): HandEvaluation | null => {
    if (!player || player.cards.length === 0) return null;

    const allCards = [...player.cards, ...(table?.communityCards || [])];

    if (allCards.length < 5) {
      return {
        rank: 'High Card',
        value: 0,
        kickers: [],
        cards: player.cards
      };
    }

    // Simplified evaluation for display
    return {
      rank: 'High Card',
      value: 0,
      kickers: [],
      cards: allCards.slice(0, 5)
    };
  }, [table?.communityCards]);

  const canCheck = useCallback((): boolean => {
    if (!currentPlayer || !table) return false;
    return table.currentBet === currentPlayer.currentBet;
  }, [currentPlayer, table]);

  const canCall = useCallback((): number => {
    if (!currentPlayer || !table) return 0;
    return Math.min(table.currentBet - currentPlayer.currentBet, currentPlayer.chips);
  }, [currentPlayer, table]);

  const getMinRaise = useCallback((): number => {
    if (!table) return 0;
    return table.currentBet + table.minRaise;
  }, [table]);

  const getMaxRaise = useCallback((): number => {
    if (!currentPlayer) return 0;
    return currentPlayer.chips + currentPlayer.currentBet;
  }, [currentPlayer]);

  const handleAction = useCallback((action: string, amount?: number) => {
    if (!table || !currentPlayer || !isCurrentPlayer) return;

    playerAction(tableId, currentPlayer.id, action, amount);
  }, [table, currentPlayer, isCurrentPlayer, tableId, playerAction]);

  const handleJoin = useCallback((seatIndex: number) => {
    if (!currentUser) return false;
    return joinTable(tableId, seatIndex);
  }, [currentUser, tableId, joinTable]);

  const handleLeave = useCallback(() => {
    if (!myPlayer) return;
    leaveTable(tableId, myPlayer.id);
  }, [myPlayer, tableId, leaveTable]);

  const handleStartGame = useCallback(() => {
    startGame(tableId);
  }, [tableId, startGame]);

  return {
    table,
    isCurrentPlayer,
    myPlayer,
    currentPlayer,

    // Actions
    handleAction,
    handleJoin,
    handleLeave,
    handleStartGame,

    // Helpers
    canCheck,
    canCall,
    getMinRaise,
    getMaxRaise,
    getPlayerHand
  };
};

export const useCurrentPlayerCards = (player: Player | null | undefined) => {
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    if (player && player.cards.length > 0) {
      setShowCards(true);
    }
  }, [player?.cards]);

  return {
    cards: player?.cards || [],
    showCards,
    setShowCards
  };
};

export const useAutoStart = (tableId: string) => {
  const table = usePokerStore(state => state.tables.find(t => t.id === tableId));
  const startGame = usePokerStore(state => state.startGame);

  useEffect(() => {
    if (table && table.stage === 'waiting') {
      const activePlayers = table.players.filter(p => p !== null);
      if (activePlayers.length >= 2) {
        const timeout = setTimeout(() => {
          startGame(tableId);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    }
  }, [table?.stage, table?.players, tableId, startGame]);
};
