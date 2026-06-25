// Core Types for Poker & Casino Platform

// ============== AUTH TYPES ==============
export type UserRole = 'OWNER' | 'ADMIN' | 'USER' | 'BOT';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  avatar: string;
  role: UserRole;
  balance: number;
  status: 'ACTIVE' | 'BANNED';
  createdAt: Date;
  isBot: boolean;
  botStyle?: BotStyle;
}

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
  users: User[];
}

// ============== POKER TYPES ==============
export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  suit: Suit;
  rank: Rank;
  faceUp: boolean;
}

export type HandRank =
  | 'High Card'
  | 'One Pair'
  | 'Two Pair'
  | 'Three of a Kind'
  | 'Straight'
  | 'Flush'
  | 'Full House'
  | 'Four of a Kind'
  | 'Straight Flush'
  | 'Royal Flush';

export interface HandEvaluation {
  rank: HandRank;
  value: number;
  kickers: number[];
  cards: Card[];
}

export type BotStyle = 'tight-passive' | 'loose-aggressive' | 'tight-aggressive' | 'loose-passive';

export type PlayerAction = 'fold' | 'check' | 'call' | 'bet' | 'raise' | 'all-in' | 'waiting' | 'thinking';

export interface Player {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  seatIndex: number;
  cards: Card[];
  chips: number;
  currentBet: number;
  totalBetInRound: number;
  action: PlayerAction;
  isAllIn: boolean;
  isFolded: boolean;
  isBot: boolean;
  botStyle?: BotStyle;
  lastActionTime?: number;
}

export type GameStage = 'waiting' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown' | 'finished';

export type GameStatus = 'open' | 'closed' | 'maintenance' | 'paused';

export interface Pot {
  amount: number;
  eligiblePlayers: string[];
}

export interface PokerTable {
  id: string;
  name: string;
  minBuyIn: number;
  maxBuyIn: number;
  smallBlind: number;
  bigBlind: number;
  players: (Player | null)[];
  communityCards: Card[];
  deck: Card[];
  dealerIndex: number;
  currentPlayerIndex: number;
  smallBlindIndex: number;
  bigBlindIndex: number;
  stage: GameStage;
  pots: Pot[];
  currentBet: number;
  minRaise: number;
  status: GameStatus;
  gameLog: string[];
  winners: Winner[] | null;
}

export interface Winner {
  playerId: string;
  amount: number;
  hand: HandEvaluation;
}

export interface PokerState {
  tables: PokerTable[];
  currentTableId: string | null;
  isSpinning: boolean;
}

// ============== CASINO TYPES ==============
export type SlotSymbol = 'seven' | 'crystal' | 'cherry' | 'banana' | 'bell' | 'bar' | 'wild' | 'star';

export interface SlotMachineConfig {
  id: string;
  name: string;
  reels: number;
  symbols: SlotSymbol[];
  paylines: number;
  minBet: number;
  maxBet: number;
  status: GameStatus;
}

export interface SlotMachineState {
  config: SlotMachineConfig;
  reelsSpinning: boolean[];
  currentSymbols: SlotSymbol[][];
  lastWin: number;
  winningLines: number[];
  balance: number;
  currentBet: number;
  selectedPaylines: number;
}

export interface RouletteBet {
  type: 'number' | 'red' | 'black' | 'even' | 'odd' | 'low' | 'high' | 'dozen' | 'column';
  value: number | number[];
  amount: number;
  payout: number;
}

export interface RouletteState {
  wheelSpinning: boolean;
  ballPosition: number;
  winningNumber: number | null;
  bets: RouletteBet[];
  history: number[];
  balance: number;
}

export type BlackjackAction = 'hit' | 'stand' | 'double' | 'split' | 'surrender';

export interface BlackjackHand {
  cards: Card[];
  value: number;
  isBusted: boolean;
  isBlackjack: boolean;
  canSplit: boolean;
  canDouble: boolean;
}

export interface BlackjackPlayer {
  id: string;
  name: string;
  avatar: string;
  hands: BlackjackHand[];
  currentHandIndex: number;
  chips: number;
  currentBet: number;
  isBot: boolean;
  hasSurrendered: boolean;
}

export interface BlackjackTable {
  id: string;
  name: string;
  dealer: BlackjackHand;
  players: (BlackjackPlayer | null)[];
  deck: Card[];
  currentPlayerIndex: number;
  stage: 'betting' | 'playing' | 'dealer' | 'finished';
  status: GameStatus;
  minBet: number;
  maxBet: number;
}

// ============== TUTORIAL TYPES ==============
export interface HandRankingInfo {
  rank: HandRank;
  name: string;
  description: string;
  example: Card[];
  probability: number;
}

export interface OddsCalculation {
  winRate: number;
  flushDraw: number;
  straightDraw: number;
  outs: number;
  potOdds: number;
}

export interface TutorialArticle {
  id: string;
  title: string;
  content: string;
  category: 'strategy' | 'math' | 'psychology';
}

// ============== ADMIN TYPES ==============
export interface AdminStats {
  totalHandle: number;
  ggr: number;
  activeTables: number;
  totalOnline: number;
  realPlayersOnline: number;
  botsOnline: number;
  avgSessionTime: number;
  dailyRevenue: { date: string; revenue: number }[];
}

export interface AdminState {
  isAuthenticated: boolean;
  isLocked: boolean;
  lockUntil: number | null;
  stats: AdminStats;
  selectedTab: string;
}

// ============== UI TYPES ==============
export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export interface ModalState {
  isOpen: boolean;
  title?: string;
  content?: React.ReactNode;
  onClose?: () => void;
}
