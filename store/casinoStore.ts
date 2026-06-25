import { create } from 'zustand';
import { SlotMachineState, SlotSymbol, RouletteState, RouletteBet, BlackjackTable, BlackjackPlayer, Card } from '@/types';
import { useAuthStore } from './authStore';

const generateId = () => Math.random().toString(36).substring(2, 15);

// ============= SLOT MACHINE =============
const SLOT_SYMBOLS: SlotSymbol[] = ['seven', 'crystal', 'cherry', 'banana', 'bell', 'bar', 'wild', 'star'];

const SYMBOL_PAYOUTS: Record<SlotSymbol, number> = {
  'seven': 100,
  'wild': 50,
  'crystal': 25,
  'bell': 15,
  'bar': 10,
  'banana': 5,
  'cherry': 3,
  'star': 2
};

const getRandomSymbol = (): SlotSymbol => {
  return SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
};

// ============= ROULETTE =============
const ROULETTE_NUMBERS = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
  5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
];

const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

const isRed = (num: number) => RED_NUMBERS.includes(num);

// ============= BLACKJACK =============
const SUITS = ['hearts', 'diamonds', 'clubs', 'spades'] as const;
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'] as const;

const createBlackjackDeck = (): Card[] => {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({
        suit,
        rank: rank as Card['rank'],
        faceUp: true
      });
    }
  }
  // Shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
};

const getCardValue = (card: Card): number => {
  if (['J', 'Q', 'K'].includes(card.rank)) return 10;
  if (card.rank === 'A') return 11;
  return parseInt(card.rank) || 10;
};

const calculateHandValue = (cards: Card[]): number => {
  let value = 0;
  let aces = 0;

  for (const card of cards) {
    const cardVal = getCardValue(card);
    if (card.rank === 'A') aces++;
    value += cardVal;
  }

  while (value > 21 && aces > 0) {
    value -= 10;
    aces--;
  }

  return value;
};

interface SlotsState {
  machines: SlotMachineState[];
  currentMachineId: string;
  spin: (machineId: string) => void;
  setBet: (machineId: string, bet: number) => void;
  setPaylines: (machineId: string, paylines: number) => void;
  setCurrentMachine: (id: string) => void;
}

interface RouletteGameState {
  state: RouletteState;
  placeBet: (bet: RouletteBet) => void;
  clearBets: () => void;
  spin: () => void;
  reset: () => void;
}

interface BlackjackGameState {
  tables: BlackjackTable[];
  currentTableId: string | null;
  joinTable: (tableId: string, seatIndex: number) => boolean;
  leaveTable: (tableId: string) => void;
  placeBet: (tableId: string, amount: number) => void;
  hit: (tableId: string) => void;
  stand: (tableId: string) => void;
  doubleDown: (tableId: string) => void;
  startDealerTurn: (tableId: string) => void;
  createTable: (name: string, minBet: number, maxBet: number) => void;
}


export const useSlotsStore = create<SlotsState>((set, get) => ({
  machines: [
    {
      config: {
        id: 'slot-1',
        name: 'Lucky Seven',
        reels: 3,
        symbols: SLOT_SYMBOLS,
        paylines: 5,
        minBet: 1,
        maxBet: 100,
        status: 'open'
      },
      reelsSpinning: [false, false, false],
      currentSymbols: [
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]
      ],
      lastWin: 0,
      winningLines: [],
      balance: 0,
      currentBet: 1,
      selectedPaylines: 5
    }
  ],
  currentMachineId: 'slot-1',

  setCurrentMachine: (id: string) => {
    set({ currentMachineId: id });
  },

  setBet: (machineId: string, bet: number) => {
    set(state => ({
      machines: state.machines.map(m =>
        m.config.id === machineId
          ? { ...m, currentBet: Math.min(Math.max(bet, m.config.minBet), m.config.maxBet) }
          : m
      )
    }));
  },

  setPaylines: (machineId: string, paylines: number) => {
    set(state => ({
      machines: state.machines.map(m =>
        m.config.id === machineId
          ? { ...m, selectedPaylines: Math.min(paylines, m.config.paylines) }
          : m
      )
    }));
  },

  spin: (machineId: string) => {
    const machine = get().machines.find(m => m.config.id === machineId);
    const user = useAuthStore.getState().currentUser;

    if (!machine || !user) return;

    const totalBet = machine.currentBet * machine.selectedPaylines;
    if (totalBet > user.balance) return;

    // Deduct bet
    useAuthStore.getState().updateUserBalance(user.id, -totalBet);

    // Start spinning animation
    set(state => ({
      machines: state.machines.map(m =>
        m.config.id === machineId
          ? { ...m, reelsSpinning: [true, true, true], lastWin: 0, winningLines: [] }
          : m
      )
    }));

    // Generate final symbols after spin
    setTimeout(() => {
      const finalSymbols = [
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()],
        [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]
      ];

      // Check for wins
      let winAmount = 0;
      const winningLines: number[] = [];

      // Check horizontal lines
      for (let row = 0; row < 3; row++) {
        const lineSymbols = [
          finalSymbols[0][row],
          finalSymbols[1][row],
          finalSymbols[2][row]
        ];

        if (lineSymbols.every(s => s === lineSymbols[0]) || lineSymbols.includes('wild')) {
          winAmount += SYMBOL_PAYOUTS[lineSymbols[0]] * machine.currentBet;
          winningLines.push(row);
        }
      }

      // Check diagonals if paylines >= 5
      if (machine.selectedPaylines >= 5) {
        const diag1 = [finalSymbols[0][0], finalSymbols[1][1], finalSymbols[2][2]];
        const diag2 = [finalSymbols[0][2], finalSymbols[1][1], finalSymbols[2][0]];

        if (diag1.every(s => s === diag1[0]) || diag1.includes('wild')) {
          winAmount += SYMBOL_PAYOUTS[diag1[0]] * machine.currentBet * 2;
          winningLines.push(3);
        }
        if (diag2.every(s => s === diag2[0]) || diag2.includes('wild')) {
          winAmount += SYMBOL_PAYOUTS[diag2[0]] * machine.currentBet * 2;
          winningLines.push(4);
        }
      }

      // Check for any two matching symbols
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 2; col++) {
          const sym = finalSymbols[col][row];
          const nextSym = finalSymbols[col + 1][row];
          if (sym === nextSym || sym === 'wild' || nextSym === 'wild') {
            winAmount += Math.floor(SYMBOL_PAYOUTS[sym] * machine.currentBet * 0.5);
          }
        }
      }

      if (winAmount > 0) {
        useAuthStore.getState().updateUserBalance(user.id, winAmount);
      }

      set(state => ({
        machines: state.machines.map(m =>
          m.config.id === machineId
            ? {
              ...m,
              reelsSpinning: [false, false, false],
              currentSymbols: finalSymbols,
              lastWin: winAmount,
              winningLines
            }
            : m
        )
      }));
    }, 2000);
  }
}));

export const useRouletteStore = create<RouletteGameState>((set, get) => ({
  state: {
    wheelSpinning: false,
    ballPosition: 0,
    winningNumber: null,
    bets: [],
    history: [],
    balance: 0
  },

  placeBet: (bet: RouletteBet) => {
    const user = useAuthStore.getState().currentUser;
    if (!user) return;

    const totalBets = get().state.bets.reduce((sum, b) => sum + b.amount, 0);
    if (totalBets + bet.amount > user.balance) return;

    useAuthStore.getState().updateUserBalance(user.id, -bet.amount);

    set(state => ({
      state: {
        ...state.state,
        bets: [...state.state.bets, { ...bet, payout: calculatePayout(bet) }]
      }
    }));
  },

  clearBets: () => {
    const bets = get().state.bets;
    const user = useAuthStore.getState().currentUser;

    if (user) {
      const totalBets = bets.reduce((sum, b) => sum + b.amount, 0);
      useAuthStore.getState().updateUserBalance(user.id, totalBets);
    }

    set(state => ({
      state: { ...state.state, bets: [] }
    }));
  },

  spin: () => {
    set(state => ({
      state: {
        ...state.state,
        wheelSpinning: true,
        winningNumber: null
      }
    }));

    setTimeout(() => {
      const winningNumber = ROULETTE_NUMBERS[Math.floor(Math.random() * ROULETTE_NUMBERS.length)];
      const user = useAuthStore.getState().currentUser;

      let totalWin = 0;
      const bets = get().state.bets;

      for (const bet of bets) {
        if (isBetWinner(bet, winningNumber)) {
          totalWin += bet.amount * bet.payout;
        }
      }

      if (totalWin > 0 && user) {
        useAuthStore.getState().updateUserBalance(user.id, totalWin);
      }

      set(state => ({
        state: {
          ...state.state,
          wheelSpinning: false,
          winningNumber,
          history: [winningNumber, ...state.state.history.slice(0, 9)],
          bets: totalWin > 0 ? [] : state.state.bets
        }
      }));
    }, 3000);
  },

  reset: () => {
    set({
      state: {
        wheelSpinning: false,
        ballPosition: 0,
        winningNumber: null,
        bets: [],
        history: [],
        balance: 0
      }
    });
  }
}));

const calculatePayout = (bet: RouletteBet): number => {
  switch (bet.type) {
    case 'number': return 35;
    case 'red':
    case 'black':
    case 'even':
    case 'odd':
    case 'low':
    case 'high': return 1;
    case 'dozen':
    case 'column': return 2;
    default: return 1;
  }
};

const isBetWinner = (bet: RouletteBet, winningNumber: number): boolean => {
  switch (bet.type) {
    case 'number':
      return bet.value === winningNumber;
    case 'red':
      return isRed(winningNumber);
    case 'black':
      return !isRed(winningNumber) && winningNumber !== 0;
    case 'even':
      return winningNumber !== 0 && winningNumber % 2 === 0;
    case 'odd':
      return winningNumber % 2 === 1;
    case 'low':
      return winningNumber >= 1 && winningNumber <= 18;
    case 'high':
      return winningNumber >= 19 && winningNumber <= 36;
    case 'dozen':
      const dozen = bet.value as number;
      return winningNumber >= (dozen - 1) * 12 + 1 && winningNumber <= dozen * 12;
    case 'column':
      const col = bet.value as number;
      return winningNumber !== 0 && winningNumber % 3 === col % 3;
    default:
      return false;
  }
};

export const useBlackjackStore = create<BlackjackGameState>((set, get) => ({
  tables: [
    {
      id: 'bj-table-1',
      name: 'Blackjack Classic',
      dealer: { cards: [], value: 0, isBusted: false, isBlackjack: false, canSplit: false, canDouble: false },
      players: [null, null, null, null, null],
      deck: createBlackjackDeck(),
      currentPlayerIndex: -1,
      stage: 'betting',
      status: 'open',
      minBet: 5,
      maxBet: 500
    }
  ],
  currentTableId: 'bj-table-1',

  createTable: (name: string, minBet: number, maxBet: number) => {
    const newTable: BlackjackTable = {
      id: generateId(),
      name,
      dealer: { cards: [], value: 0, isBusted: false, isBlackjack: false, canSplit: false, canDouble: false },
      players: [null, null, null, null, null],
      deck: createBlackjackDeck(),
      currentPlayerIndex: -1,
      stage: 'betting',
      status: 'open',
      minBet,
      maxBet
    };

    set(state => ({
      tables: [...state.tables, newTable]
    }));
  },

  joinTable: (tableId: string, seatIndex: number): boolean => {
    const table = get().tables.find(t => t.id === tableId);
    const user = useAuthStore.getState().currentUser;

    if (!table || !user || table.players[seatIndex] !== null) return false;

    const newPlayer: BlackjackPlayer = {
      id: generateId(),
      name: user.name,
      avatar: user.avatar,
      hands: [{ cards: [], value: 0, isBusted: false, isBlackjack: false, canSplit: false, canDouble: true }],
      currentHandIndex: 0,
      chips: user.balance,
      currentBet: 0,
      isBot: false,
      hasSurrendered: false
    };

    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? { ...t, players: t.players.map((p, i) => i === seatIndex ? newPlayer : p) }
          : t
      )
    }));

    return true;
  },

  leaveTable: (tableId: string) => {
    const user = useAuthStore.getState().currentUser;
    if (!user) return;

    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? { ...t, players: t.players.map(p => p?.name === user.name ? null : p) }
          : t
      )
    }));
  },

  placeBet: (tableId: string, amount: number) => {
    const table = get().tables.find(t => t.id === tableId);
    const user = useAuthStore.getState().currentUser;

    if (!table || table.status !== 'open' || table.stage !== 'betting') return;

    const playerIndex = table.players.findIndex(p => p?.name === user?.name);
    if (playerIndex === -1) return;

    const player = table.players[playerIndex];
    if (!player || amount > player.chips || amount < table.minBet || amount > table.maxBet) return;

    useAuthStore.getState().updateUserBalance(user!.id, -amount);

    const deck = [...table.deck];
    const card1 = deck.pop()!;
    const card2 = deck.pop()!;

    set(state => ({
      tables: state.tables.map(t => {
        if (t.id !== tableId) return t;
        const newPlayers = t.players.map((p, i) => {
          if (i !== playerIndex || !p) return p;
          return {
            ...p,
            currentBet: amount,
            chips: p.chips - amount,
            hands: [{
              cards: [card1, card2],
              value: calculateHandValue([card1, card2]),
              isBusted: false,
              isBlackjack: calculateHandValue([card1, card2]) === 21,
              canSplit: card1.rank === card2.rank && p.chips >= amount,
              canDouble: p.chips >= amount
            }]
          };
        }) as BlackjackPlayer[];
        return { ...t, deck, players: newPlayers };
      })
    }));

    // Check if all players have placed bets, then deal dealer cards and start
    const updatedTable = get().tables.find(t => t.id === tableId);
    if (updatedTable) {
      const readyPlayers = updatedTable.players.filter(p => p && p.currentBet > 0);
      if (readyPlayers.length > 0) {
        // Start the game
        const dealerDeck = [...updatedTable.deck];
        const dealerCard1 = dealerDeck.pop()!;
        const dealerCard2 = dealerDeck.pop()!;
        dealerCard2.faceUp = false;

        const firstPlayerIndex = updatedTable.players.findIndex(p => p && p.currentBet > 0);

        set(state => ({
          tables: state.tables.map(t =>
            t.id === tableId
              ? {
                ...t,
                deck: dealerDeck,
                dealer: {
                  cards: [dealerCard1, dealerCard2],
                  value: getCardValue(dealerCard1),
                  isBusted: false,
                  isBlackjack: calculateHandValue([dealerCard1, dealerCard2]) === 21,
                  canSplit: false,
                  canDouble: false
                },
                stage: 'playing',
                currentPlayerIndex: firstPlayerIndex
              }
              : t
          )
        }));
      }
    }
  },

  hit: (tableId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    const user = useAuthStore.getState().currentUser;

    if (!table || table.stage !== 'playing') return;

    const playerIndex = table.players.findIndex(p => p?.name === user?.name);
    if (playerIndex !== table.currentPlayerIndex || playerIndex === -1) return;

    const player = table.players[playerIndex];
    if (!player) return;

    const deck = [...table.deck];
    const card = deck.pop()!;
    const newCards = [...player.hands[0].cards, card];
    const newValue = calculateHandValue(newCards);

    set(state => ({
      tables: state.tables.map(t => {
        if (t.id !== tableId) return t;
        const newPlayers = t.players.map((p, i) => {
          if (i !== playerIndex || !p) return p;
          return {
            ...p,
            hands: [{
              cards: newCards,
              value: newValue,
              isBusted: newValue > 21,
              isBlackjack: false,
              canSplit: false,
              canDouble: false
            }]
          };
        }) as BlackjackPlayer[];
        return { ...t, deck, players: newPlayers };
      })
    }));

    // If busted, move to next player
    if (newValue > 21) {
      get().stand(tableId);
    }
  },

  stand: (tableId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    if (!table) return;

    const nextPlayerIndex = table.players.findIndex((p, i) =>
      i > table.currentPlayerIndex && p && !p.hands[0].isBusted
    );

    if (nextPlayerIndex === -1) {
      // All players done, dealer's turn
      get().startDealerTurn(tableId);
    } else {
      set(state => ({
        tables: state.tables.map(t =>
          t.id === tableId
            ? { ...t, currentPlayerIndex: nextPlayerIndex }
            : t
        )
      }));
    }
  },

  doubleDown: (tableId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    const user = useAuthStore.getState().currentUser;

    if (!table || table.stage !== 'playing') return;

    const playerIndex = table.players.findIndex(p => p?.name === user?.name);
    if (playerIndex !== table.currentPlayerIndex || playerIndex === -1) return;

    const player = table.players[playerIndex];
    if (!player || player.chips < player.currentBet) return;

    const deck = [...table.deck];
    const card = deck.pop()!;
    const newCards = [...player.hands[0].cards, card];
    const newValue = calculateHandValue(newCards);

    useAuthStore.getState().updateUserBalance(user!.id, -player.currentBet);

    set(state => ({
      tables: state.tables.map(t => {
        if (t.id !== tableId) return t;
        const newPlayers = t.players.map((p, i) => {
          if (i !== playerIndex || !p) return p;
          return {
            ...p,
            currentBet: p.currentBet * 2,
            chips: p.chips - p.currentBet,
            hands: [{
              cards: newCards,
              value: newValue,
              isBusted: newValue > 21,
              isBlackjack: false,
              canSplit: false,
              canDouble: false
            }]
          };
        }) as BlackjackPlayer[];
        return { ...t, deck, players: newPlayers };
      })
    }));

    get().stand(tableId);
  },

  startDealerTurn: (tableId: string) => {
    const table = get().tables.find(t => t.id === tableId);
    if (!table) return;

    set(state => ({
      tables: state.tables.map(t =>
        t.id === tableId
          ? { ...t, stage: 'dealer' as const }
          : t
      )
    }));

    // Reveal dealer's hidden card
    let dealerCards = [...table.dealer.cards];
    dealerCards[1].faceUp = true;
    let dealerValue = calculateHandValue(dealerCards);
    let deck = [...table.deck];

    const dealerPlay = () => {
      if (dealerValue < 17) {
        const card = deck.pop()!;
        dealerCards.push(card);
        dealerValue = calculateHandValue(dealerCards);

        set(state => ({
          tables: state.tables.map(t =>
            t.id === tableId
              ? {
                ...t,
                deck,
                dealer: {
                  cards: dealerCards,
                  value: dealerValue,
                  isBusted: dealerValue > 21,
                  isBlackjack: false,
                  canSplit: false,
                  canDouble: false
                }
              }
              : t
          )
        }));

        setTimeout(dealerPlay, 800);
      } else {
        // Dealer done, calculate winner
        const updatedTable = get().tables.find(t => t.id === tableId)!;
        const players = updatedTable.players.filter(p => p && p.currentBet > 0) as BlackjackPlayer[];

        for (const player of players) {
          const playerHand = player.hands[0];
          const playerValue = playerHand.value;
          const user = useAuthStore.getState().users.find(u => u.name === player.name);
          if (!user) continue;

          if (playerHand.isBusted) {
            // Player loses
            continue;
          }

          if (dealerValue > 21 || playerValue > dealerValue) {
            // Player wins
            const winAmount = playerHand.isBlackjack
              ? player.currentBet * 2.5
              : player.currentBet * 2;
            useAuthStore.getState().updateUserBalance(user.id, winAmount);
          } else if (playerValue === dealerValue) {
            // Push - return bet
            useAuthStore.getState().updateUserBalance(user.id, player.currentBet);
          }
        }

        set(state => ({
          tables: state.tables.map(t =>
            t.id === tableId
              ? { ...t, stage: 'finished' as const }
              : t
          )
        }));

        // Reset table after delay
        setTimeout(() => {
          set(state => ({
            tables: state.tables.map(t =>
              t.id === tableId
                ? {
                  ...t,
                  players: t.players.map(p => p ? {
                    ...p,
                    currentBet: 0,
                    hands: [{ cards: [], value: 0, isBusted: false, isBlackjack: false, canSplit: false, canDouble: true }],
                    hasSurrendered: false
                  } : null),
                  dealer: { cards: [], value: 0, isBusted: false, isBlackjack: false, canSplit: false, canDouble: false },
                  deck: createBlackjackDeck(),
                  stage: 'betting',
                  currentPlayerIndex: -1
                }
                : t
            )
          }));
        }, 3000);
      }
    };

    setTimeout(dealerPlay, 1000);
  }
}));

// Utility exports
export { calculateHandValue as getHandValue, ROULETTE_NUMBERS, RED_NUMBERS, isRed, SYMBOL_PAYOUTS };
