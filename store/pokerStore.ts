import { create } from 'zustand';
import {
  PokerTable,
  Player,
  Card,
  Suit,
  Rank,
  GameStage,
  Winner,
  HandRank
} from '@/types';
import { useAuthStore } from './authStore';

const SUITS: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
const RANKS: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

const RANK_VALUES: Record<Rank, number> = {
  '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
  '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14
};

const generateId = () => Math.random().toString(36).substring(2, 15);

const createDeck = (): Card[] => {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank, faceUp: false });
    }
  }
  return shuffleDeck(deck);
};

const shuffleDeck = (deck: Card[]): Card[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const evaluateHand = (playerCards: Card[], communityCards: Card[]): { rank: string; value: number; cards: Card[] } => {
  const allCards = [...playerCards, ...communityCards];
  if (allCards.length < 5) {
    return { rank: 'High Card', value: RANK_VALUES[playerCards[0]?.rank || '2'], cards: playerCards };
  }

  const suits = allCards.map(c => c.suit);
  const ranks = allCards.map(c => RANK_VALUES[c.rank]);

  // Count suits and ranks
  const suitCounts: Record<string, number> = {};
  const rankCounts: Record<number, number> = {};

  suits.forEach(s => suitCounts[s] = (suitCounts[s] || 0) + 1);
  ranks.forEach(r => rankCounts[r] = (rankCounts[r] || 0) + 1);

  const isFlush = Object.values(suitCounts).some(c => c >= 5);
  const sortedRanks = [...new Set(ranks)].sort((a, b) => b - a);

  // Check straight
  let isStraight = false;
  for (let i = 0; i < sortedRanks.length - 4; i++) {
    if (sortedRanks[i] - sortedRanks[i + 4] === 4) isStraight = true;
  }
  // Wheel straight
  if (sortedRanks.includes(14) && sortedRanks.includes(5) && sortedRanks.includes(4) && sortedRanks.includes(3) && sortedRanks.includes(2)) {
    isStraight = true;
  }

  const counts = Object.values(rankCounts).sort((a, b) => b - a);

  // Royal Flush
  if (isFlush && isStraight && sortedRanks[0] === 14) {
    return { rank: 'Royal Flush', value: 10000000, cards: allCards.slice(0, 5) };
  }

  // Straight Flush
  if (isFlush && isStraight) {
    return { rank: 'Straight Flush', value: 9000000, cards: allCards.slice(0, 5) };
  }

  // Four of a Kind
  if (counts[0] === 4) {
    return { rank: 'Four of a Kind', value: 8000000, cards: allCards.slice(0, 5) };
  }

  // Full House
  if (counts[0] === 3 && counts[1] >= 2) {
    return { rank: 'Full House', value: 7000000, cards: allCards.slice(0, 5) };
  }

  // Flush
  if (isFlush) {
    return { rank: 'Flush', value: 6000000, cards: allCards.slice(0, 5) };
  }

  // Straight
  if (isStraight) {
    return { rank: 'Straight', value: 5000000, cards: allCards.slice(0, 5) };
  }

  // Three of a Kind
  if (counts[0] === 3) {
    return { rank: 'Three of a Kind', value: 4000000, cards: allCards.slice(0, 5) };
  }

  // Two Pair
  if (counts[0] === 2 && counts[1] === 2) {
    return { rank: 'Two Pair', value: 3000000, cards: allCards.slice(0, 5) };
  }

  // One Pair
  if (counts[0] === 2) {
    return { rank: 'One Pair', value: 2000000, cards: allCards.slice(0, 5) };
  }

  // High Card
  const sortedCards = allCards.sort((a, b) => RANK_VALUES[b.rank] - RANK_VALUES[a.rank]);
  return { rank: 'High Card', value: RANK_VALUES[sortedCards[0].rank], cards: sortedCards.slice(0, 5) };
};

const evaluatePreflopStrength = (cards: Card[]): number => {
  const v1 = RANK_VALUES[cards[0].rank];
  const v2 = RANK_VALUES[cards[1].rank];
  const suited = cards[0].suit === cards[1].suit;

  if (v1 === v2) {
    return v1 >= 10 ? 0.9 : v1 >= 7 ? 0.7 : 0.5;
  }

  const highCard = Math.max(v1, v2);
  const lowCard = Math.min(v1, v2);

  if (highCard === 14 && lowCard >= 11) return lowCard === 13 ? 0.85 : 0.65;
  if (suited && Math.abs(v1 - v2) === 1) return highCard >= 10 ? 0.6 : 0.4;
  if (highCard >= 13 && lowCard >= 10) return 0.4;

  return 0.15;
};

const calculateBotDecision = (
  player: Player,
  table: PokerTable
): { action: 'fold' | 'check' | 'call' | 'raise'; amount: number } => {
  const callAmount = table.currentBet - player.currentBet;
  const style = player.botStyle || 'tight-passive';

  let handStrength = 0;
  if (table.stage === 'preflop') {
    handStrength = evaluatePreflopStrength(player.cards);
  } else {
    const eval_ = evaluateHand(player.cards, table.communityCards);
    const value = eval_.value;
    if (value >= 8000000) handStrength = 0.95;
    else if (value >= 6000000) handStrength = 0.7;
    else if (value >= 3000000) handStrength = 0.5;
    else if (value >= 2000000) handStrength = 0.3;
    else handStrength = 0.1;
  }

  const potOdds = table.pots.reduce((sum, p) => sum + p.amount, 0);
  const canAffordCall = callAmount <= player.chips;
  const canAffordRaise = callAmount + table.bigBlind * 2 <= player.chips;

  switch (style) {
    case 'tight-aggressive':
      if (handStrength > 0.6) {
        if (handStrength > 0.75 && canAffordRaise) {
          return { action: 'raise', amount: Math.min(table.bigBlind * 3, player.chips) };
        }
        return { action: callAmount === 0 ? 'check' : 'call', amount: Math.min(callAmount, player.chips) };
      }
      if (handStrength > 0.35 && callAmount === 0) return { action: 'check', amount: 0 };
      return { action: 'fold', amount: 0 };

    case 'loose-aggressive':
      if (handStrength > 0.3 || Math.random() > 0.6) {
        if (Math.random() > 0.5 && canAffordRaise) {
          return { action: 'raise', amount: Math.min(table.bigBlind * 2, player.chips) };
        }
        if (canAffordCall || callAmount === 0) {
          return { action: callAmount === 0 ? 'check' : 'call', amount: Math.min(callAmount, player.chips) };
        }
      }
      return { action: 'fold', amount: 0 };

    case 'tight-passive':
      if (handStrength > 0.5) {
        return { action: callAmount === 0 ? 'check' : 'call', amount: Math.min(callAmount, player.chips) };
      }
      if (callAmount === 0) return { action: 'check', amount: 0 };
      return { action: 'fold', amount: 0 };

    case 'loose-passive':
      if (handStrength > 0.2 || callAmount < player.chips * 0.1) {
        return { action: callAmount === 0 ? 'check' : 'call', amount: Math.min(callAmount, player.chips) };
      }
      if (callAmount === 0) return { action: 'check', amount: 0 };
      return { action: 'fold', amount: 0 };

    default:
      return { action: 'fold', amount: 0 };
  }
};

const createInitialTable = (id: string, name: string, smallBlind: number, bigBlind: number): PokerTable => ({
  id,
  name,
  minBuyIn: bigBlind * 20,
  maxBuyIn: bigBlind * 200,
  smallBlind,
  bigBlind,
  players: Array(9).fill(null),
  communityCards: [],
  deck: createDeck(),
  dealerIndex: -1,
  currentPlayerIndex: -1,
  smallBlindIndex: -1,
  bigBlindIndex: -1,
  stage: 'waiting',
  pots: [],
  currentBet: 0,
  minRaise: bigBlind,
  status: 'open',
  gameLog: [],
  winners: null
});

const defaultTables: PokerTable[] = [
  createInitialTable('table-1', 'Beginner Paradise', 1, 2),
  createInitialTable('table-2', 'Classic Hold\'em', 5, 10),
  createInitialTable('table-3', 'High Stakes Dynasty', 25, 50)
];

interface PokerStore {
  tables: PokerTable[];
  currentTableId: string | null;
  setCurrentTable: (tableId: string) => void;
  joinTable: (tableId: string, seatIndex: number) => boolean;
  leaveTable: (tableId: string, playerId: string) => void;
  startGame: (tableId: string) => void;
  playerAction: (tableId: string, playerId: string, action: string, amount?: number) => void;
  processBotActions: (tableId: string) => void;
  setTableStatus: (tableId: string, status: 'open' | 'closed' | 'maintenance' | 'paused') => void;
  kickPlayer: (playerId: string) => void;
  getAvailableBots: () => { id: string; name: string; avatar: string; botStyle: string; balance: number }[];
}

export const usePokerStore = create<PokerStore>((set, get) => ({
  tables: defaultTables,
  currentTableId: null,

  setCurrentTable: (tableId: string) => {
    set({ currentTableId: tableId });
  },

  getAvailableBots: () => {
    return useAuthStore.getState().users
      .filter(u => u.isBot && u.status === 'ACTIVE')
      .map(b => ({
        id: b.id,
        name: b.name,
        avatar: b.avatar,
        botStyle: b.botStyle || 'loose-passive',
        balance: b.balance
      }));
  },

  joinTable: (tableId: string, seatIndex: number): boolean => {
    const { tables } = get();
    const table = tables.find(t => t.id === tableId);
    if (!table) return false;

    const currentUser = useAuthStore.getState().currentUser;
    if (!currentUser) return false;

    if (table.players[seatIndex] !== null) return false;
    if (currentUser.balance < table.minBuyIn) return false;

    const buyIn = Math.min(table.maxBuyIn, Math.max(table.minBuyIn, currentUser.balance));

    const newPlayer: Player = {
      id: generateId(),
      userId: currentUser.id,
      name: currentUser.name,
      avatar: currentUser.avatar,
      seatIndex,
      cards: [],
      chips: buyIn,
      currentBet: 0,
      totalBetInRound: 0,
      action: 'waiting',
      isAllIn: false,
      isFolded: false,
      isBot: false
    };

    useAuthStore.getState().updateUserBalance(currentUser.id, -buyIn);

    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? {
            ...t,
            players: t.players.map((p, i) => i === seatIndex ? newPlayer : p),
            gameLog: [...t.gameLog, `${currentUser.name} joined at seat ${seatIndex + 1}`]
          }
          : t
      )
    }));

    return true;
  },

  leaveTable: (tableId: string, playerId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    if (!table) return;

    const player = table.players.find(p => p?.id === playerId);
    if (!player) return;

    useAuthStore.getState().updateUserBalance(player.userId, player.chips);

    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? {
            ...t,
            players: t.players.map(p => p?.id === playerId ? null : p),
            gameLog: [...t.gameLog, `${player.name} left the table`]
          }
          : t
      )
    }));
  },

  startGame: (tableId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    if (!table || table.status !== 'open') return;

    const activePlayers = table.players.filter(p => p !== null && p!.chips > 0);
    if (activePlayers.length < 2) {
      // Add bots to fill the table
      const botUsers = useAuthStore.getState().users.filter(u => u.isBot && u.status === 'ACTIVE');
      const emptySeats = table.players.map((p, i) => p === null ? i : -1).filter(i => i >= 0);
      const botsToAdd = Math.min(emptySeats.length, 4 - activePlayers.length, botUsers.length);

      let updatedPlayers = [...table.players];
      let logs = [...table.gameLog];

      for (let i = 0; i < botsToAdd; i++) {
        const botUser = botUsers[i];
        const seatIndex = emptySeats[i];
        const buyIn = Math.min(table.maxBuyIn, botUser.balance);

        const botPlayer: Player = {
          id: generateId(),
          userId: botUser.id,
          name: botUser.name,
          avatar: botUser.avatar,
          seatIndex,
          cards: [],
          chips: buyIn,
          currentBet: 0,
          totalBetInRound: 0,
          action: 'waiting',
          isAllIn: false,
          isFolded: false,
          isBot: true,
          botStyle: botUser.botStyle
        };

        updatedPlayers[seatIndex] = botPlayer;
        useAuthStore.getState().updateUserBalance(botUser.id, -buyIn);
        logs.push(`${botUser.name} (bot) joined the table`);
      }

      set(state => ({
        tables: state.tables.map(t =>
          t.id === tableId
            ? { ...t, players: updatedPlayers, gameLog: logs }
            : t
        )
      }));
    }

    // After ensuring players are at the table, actually start the hand
    setTimeout(() => {
      const currentTable = get().tables.find(t => t.id === tableId);
      if (!currentTable) return;

      const deck = shuffleDeck(createDeck());
      const playersWithCards = [...currentTable.players];
      const activeIndices: number[] = [];

      playersWithCards.forEach((p, i) => {
        if (p && p.chips > 0) {
          p.cards = [deck.pop()!, deck.pop()!];
          p.action = 'waiting';
          p.isFolded = false;
          p.isAllIn = false;
          p.currentBet = 0;
          p.totalBetInRound = 0;
          activeIndices.push(i);
        }
      });

      const activeCount = activeIndices.length;
      if (activeCount < 2) return;

      // Set dealer
      let newDealer = currentTable.dealerIndex;
      if (newDealer < 0 || !playersWithCards[newDealer]) {
        newDealer = activeIndices[0];
      } else {
        const currentIdx = activeIndices.indexOf(newDealer);
        newDealer = activeIndices[(currentIdx + 1) % activeCount];
      }

      const dealerPos = activeIndices.indexOf(newDealer);
      const sbIdx = activeIndices[(dealerPos + 1) % activeCount];
      const bbIdx = activeIndices[(dealerPos + 2) % activeCount];

      // Post blinds
      const sbPlayer = playersWithCards[sbIdx];
      const bbPlayer = playersWithCards[bbIdx];

      if (sbPlayer) {
        const sbAmount = Math.min(currentTable.smallBlind, sbPlayer.chips);
        sbPlayer.chips -= sbAmount;
        sbPlayer.currentBet = sbAmount;
        sbPlayer.totalBetInRound = sbAmount;
      }

      if (bbPlayer) {
        const bbAmount = Math.min(currentTable.bigBlind, bbPlayer.chips);
        bbPlayer.chips -= bbAmount;
        bbPlayer.currentBet = bbAmount;
        bbPlayer.totalBetInRound = bbAmount;
      }

      const totalPot = (sbPlayer?.currentBet || 0) + (bbPlayer?.currentBet || 0);
      const firstToAct = activeIndices[(dealerPos + 3) % activeCount];

      set(state => ({
        tables: state.tables.map(t =>
          t.id === tableId
            ? {
              ...t,
              players: playersWithCards,
              deck,
              communityCards: [],
              stage: 'preflop',
              dealerIndex: newDealer,
              smallBlindIndex: sbIdx,
              bigBlindIndex: bbIdx,
              currentPlayerIndex: firstToAct,
              pots: [{ amount: totalPot, eligiblePlayers: activeIndices.map(String) }],
              currentBet: currentTable.bigBlind,
              minRaise: currentTable.bigBlind,
              winners: null,
              gameLog: [...t.gameLog, `New hand started! ${sbPlayer?.name} posts SB, ${bbPlayer?.name} posts BB`]
            }
            : t
        )
      }));

      // Process bots if current player is a bot
      const currentPlayer = playersWithCards[firstToAct];
      if (currentPlayer?.isBot) {
        setTimeout(() => get().processBotActions(tableId), 2000);
      }
    }, 500);
  },

  playerAction: (tableId: string, playerId: string, action: string, amount?: number) => {
    const table = get().tables.find(t => t.id === tableId);
    if (!table || table.status !== 'open') return;

    const currentIdx = table.currentPlayerIndex;
    const player = table.players[currentIdx];

    if (!player || player.id !== playerId) return;

    const updatedPlayers = [...table.players];
    let logs = [...table.gameLog];
    let newCurrentBet = table.currentBet;
    let newPots = [...table.pots];

    const callAmount = table.currentBet - player.currentBet;

    switch (action) {
      case 'fold':
        updatedPlayers[currentIdx] = { ...player, isFolded: true, action: 'fold' };
        logs.push(`${player.name} folds`);
        break;

      case 'check':
        if (callAmount > 0) return;
        updatedPlayers[currentIdx] = { ...player, action: 'check' };
        logs.push(`${player.name} checks`);
        break;

      case 'call':
        const actualCall = Math.min(callAmount, player.chips);
        updatedPlayers[currentIdx] = {
          ...player,
          chips: player.chips - actualCall,
          currentBet: player.currentBet + actualCall,
          totalBetInRound: player.totalBetInRound + actualCall,
          action: 'call',
          isAllIn: actualCall === player.chips
        };
        logs.push(`${player.name} calls $${actualCall}`);
        break;

      case 'bet':
      case 'raise':
        const raiseTotal = Math.max(amount || table.minRaise, callAmount);
        const actualRaise = Math.min(raiseTotal, player.chips);
        const newBet = player.currentBet + actualRaise;
        updatedPlayers[currentIdx] = {
          ...player,
          chips: player.chips - actualRaise,
          currentBet: newBet,
          totalBetInRound: player.totalBetInRound + actualRaise,
          action: 'raise',
          isAllIn: actualRaise === player.chips
        };
        newCurrentBet = newBet;
        logs.push(`${player.name} raises to $${newBet}`);
        // Reset other players' waiting status
        for (let i = 0; i < updatedPlayers.length; i++) {
          const p = updatedPlayers[i];
          if (p && i !== currentIdx && !p.isFolded && !p.isAllIn) {
            updatedPlayers[i] = { ...p, action: 'waiting' };
          }
        }
        break;

      case 'all-in':
        const allInAmount = player.chips;
        const newBet2 = player.currentBet + allInAmount;
        updatedPlayers[currentIdx] = {
          ...player,
          chips: 0,
          currentBet: newBet2,
          totalBetInRound: player.totalBetInRound + allInAmount,
          action: 'all-in',
          isAllIn: true
        };
        if (newBet2 > newCurrentBet) newCurrentBet = newBet2;
        logs.push(`${player.name} goes ALL-IN ($${allInAmount})`);
        for (let i = 0; i < updatedPlayers.length; i++) {
          const p = updatedPlayers[i];
          if (p && i !== currentIdx && !p.isFolded && !p.isAllIn) {
            updatedPlayers[i] = { ...p, action: 'waiting' };
          }
        }
        break;
    }

    // Find next player and check if round is complete
    const activePlayers = updatedPlayers.filter(p => p && !p.isFolded);

    // Check for showdown (only one player left)
    if (activePlayers.length === 1) {
      const winner = activePlayers[0]!;
      const potTotal = table.pots.reduce((sum, p) => sum + p.amount, 0) +
        updatedPlayers.reduce((sum, p) => sum + (p?.totalBetInRound || 0), 0);

      updatedPlayers[updatedPlayers.indexOf(winner)] = {
        ...winner,
        chips: winner.chips + potTotal
      };

      useAuthStore.getState().updateUserBalance(winner.userId, potTotal);

      logs.push(`${winner.name} wins $${potTotal}!`);

      set(state => ({
        tables: state.tables.map(t => {
          if (t.id !== tableId) return t;
          const handEval = evaluateHand(winner.cards, table.communityCards);
          return {
            ...t,
            players: updatedPlayers,
            stage: 'finished' as const,
            winners: [{
              playerId: winner.id,
              amount: potTotal,
              hand: {
                rank: handEval.rank as HandRank,
                value: handEval.value,
                kickers: [],
                cards: handEval.cards
              }
            }],
            gameLog: logs
          };
        })
      }));

      // Auto-restart after delay
      setTimeout(() => get().startGame(tableId), 4000);
      return;
    }

    // Find next active player
    let nextIdx = (currentIdx + 1) % 9;
    let found = false;
    for (let i = 0; i < 9; i++) {
      const p = updatedPlayers[nextIdx];
      if (p && !p.isFolded && !p.isAllIn && p.action === 'waiting') {
        found = true;
        break;
      }
      nextIdx = (nextIdx + 1) % 9;
    }

    // Check if betting round is complete
    const roundComplete = activePlayers.every(p =>
      p!.isAllIn ||
      p!.currentBet === newCurrentBet ||
      (p!.action !== 'waiting' && p!.currentBet >= newCurrentBet)
    );

    // Update pots
    const totalBetInRound = updatedPlayers.reduce((sum, p) => sum + (p?.totalBetInRound || 0), 0);
    newPots = [{ amount: totalBetInRound, eligiblePlayers: activePlayers.map(p => p!.id) }];

    if (roundComplete && !found) {
      // Advance to next stage
      let newStage = table.stage;
      let newCommunityCards = [...table.communityCards];
      let newDeck = [...table.deck];
      let showWinners: Winner[] | null = null;

      switch (table.stage) {
        case 'preflop':
          // Deal flop
          newDeck.pop(); // Burn
          for (let i = 0; i < 3; i++) {
            const card = newDeck.pop()!;
            card.faceUp = true;
            newCommunityCards.push(card);
          }
          newStage = 'flop';
          logs.push('Flop dealt');
          break;
        case 'flop':
          newDeck.pop();
          const turn = newDeck.pop()!;
          turn.faceUp = true;
          newCommunityCards.push(turn);
          newStage = 'turn';
          logs.push('Turn dealt');
          break;
        case 'turn':
          newDeck.pop();
          const river = newDeck.pop()!;
          river.faceUp = true;
          newCommunityCards.push(river);
          newStage = 'river';
          logs.push('River dealt');
          break;
        case 'river':
          // Showdown
          newStage = 'showdown';
          logs.push('SHOWDOWN!');

          const showdownPlayers = activePlayers as Player[];
          let bestHand = -1;
          let winnerIdx = 0;

          showdownPlayers.forEach((p, i) => {
            const eval_ = evaluateHand(p.cards, newCommunityCards);
            if (eval_.value > bestHand) {
              bestHand = eval_.value;
              winnerIdx = i;
            }
          });

          const potTotal = table.pots.reduce((sum, p) => sum + p.amount, 0) +
            updatedPlayers.reduce((sum, p) => sum + (p?.totalBetInRound || 0), 0);

          const showdownWinner = showdownPlayers[winnerIdx];
          const winnerEval = evaluateHand(showdownWinner.cards, newCommunityCards);

          updatedPlayers[updatedPlayers.indexOf(showdownWinner)] = {
            ...showdownWinner,
            chips: showdownWinner.chips + potTotal
          };

          useAuthStore.getState().updateUserBalance(showdownWinner.userId, potTotal);

          logs.push(`${showdownWinner.name} wins $${potTotal} with ${winnerEval.rank}!`);
          showWinners = [{ playerId: showdownWinner.id, amount: potTotal, hand: { rank: winnerEval.rank as HandRank, value: winnerEval.value, kickers: [], cards: winnerEval.cards } }];
          newStage = 'finished';
          break;
      }

      // Reset betting state for new round
      if (newStage !== 'finished' && newStage !== 'showdown') {
        for (let i = 0; i < updatedPlayers.length; i++) {
          const p = updatedPlayers[i];
          if (p && !p.isFolded && !p.isAllIn) {
            updatedPlayers[i] = { ...p, currentBet: 0, totalBetInRound: 0, action: 'waiting' };
          }
        }

        // Find first active player after dealer
        let firstActive = -1;
        for (let i = 1; i <= 9; i++) {
          const idx = (table.dealerIndex + i) % 9;
          const p = updatedPlayers[idx];
          if (p && !p.isFolded && !p.isAllIn) {
            firstActive = idx;
            break;
          }
        }

        set(state => ({
          tables: state.tables.map(t =>
            t.id === tableId
              ? {
                ...t,
                players: updatedPlayers,
                communityCards: newCommunityCards,
                deck: newDeck,
                stage: newStage,
                currentPlayerIndex: firstActive,
                pots: newPots,
                currentBet: 0,
                gameLog: logs,
                winners: showWinners
              }
              : t
          )
        }));

        // Process bot if needed
        const nextPlayer = updatedPlayers[firstActive];
        if (nextPlayer?.isBot) {
          setTimeout(() => get().processBotActions(tableId), 1500);
        }
        return;
      }

      if (showWinners) {
        set(state => ({
          tables: state.tables.map(t =>
            t.id === tableId
              ? {
                ...t,
                players: updatedPlayers,
                communityCards: newCommunityCards,
                stage: 'finished',
                winners: showWinners,
                gameLog: logs
              }
              : t
          )
        }));

        setTimeout(() => get().startGame(tableId), 4000);
        return;
      }
    }

    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? {
            ...t,
            players: updatedPlayers,
            currentPlayerIndex: nextIdx,
            pots: newPots,
            currentBet: newCurrentBet,
            gameLog: logs
          }
          : t
      )
    }));

    // Process bot if needed
    const nextPlayer = updatedPlayers[nextIdx];
    if (nextPlayer?.isBot) {
      setTimeout(() => get().processBotActions(tableId), 1500);
    }
  },

  processBotActions: (tableId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    if (!table || table.status !== 'open') return;

    const currentPlayer = table.players[table.currentPlayerIndex];
    if (!currentPlayer || !currentPlayer.isBot || currentPlayer.isFolded) {
      // Move to next player if needed
      return;
    }

    const decision = calculateBotDecision(currentPlayer, table);

    setTimeout(() => {
      get().playerAction(tableId, currentPlayer.id, decision.action, decision.amount);
    }, 1000);
  },

  setTableStatus: (tableId: string, status: 'open' | 'closed' | 'maintenance' | 'paused') => {
    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? { ...t, status, gameLog: [...t.gameLog, `Table status changed to ${status}`] }
          : t
      )
    }));
  },

  kickPlayer: (playerId: string) => {
    const tables = get().tables;
    for (const table of tables) {
      const player = table.players.find(p => p?.id === playerId || p?.userId === playerId);
      if (player) {
        useAuthStore.getState().updateUserBalance(player.userId, player.chips);
        useAuthStore.getState().banUser(player.userId);

        set(state => ({
          tables: state.tables.map(t =>
            t.id === table.id
              ? {
                ...t,
                players: t.players.map(p => p?.id === player.id ? null : p),
                gameLog: [...t.gameLog, `${player.name} was kicked by admin`]
              }
              : t
          )
        }));
      }
    }
  }
}));
