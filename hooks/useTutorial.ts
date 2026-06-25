import { useMemo, useState, useEffect } from 'react';
import { HandRankingInfo, OddsCalculation, Card, HandRank } from '@/types';

const HAND_RANKINGS: HandRankingInfo[] = [
  {
    rank: 'Royal Flush',
    name: 'Royal Flush',
    description: 'The highest straight flush: A, K, Q, J, 10 of the same suit. The rarest hand in poker.',
    example: [
      { suit: 'hearts', rank: 'A', faceUp: true },
      { suit: 'hearts', rank: 'K', faceUp: true },
      { suit: 'hearts', rank: 'Q', faceUp: true },
      { suit: 'hearts', rank: 'J', faceUp: true },
      { suit: 'hearts', rank: '10', faceUp: true }
    ],
    probability: 0.000154
  },
  {
    rank: 'Straight Flush',
    name: 'Straight Flush',
    description: 'Five consecutive cards of the same suit. Second rarest hand.',
    example: [
      { suit: 'spades', rank: '9', faceUp: true },
      { suit: 'spades', rank: '8', faceUp: true },
      { suit: 'spades', rank: '7', faceUp: true },
      { suit: 'spades', rank: '6', faceUp: true },
      { suit: 'spades', rank: '5', faceUp: true }
    ],
    probability: 0.00139
  },
  {
    rank: 'Four of a Kind',
    name: 'Four of a Kind',
    description: 'Four cards of the same rank. Also known as "quads".',
    example: [
      { suit: 'hearts', rank: 'K', faceUp: true },
      { suit: 'diamonds', rank: 'K', faceUp: true },
      { suit: 'clubs', rank: 'K', faceUp: true },
      { suit: 'spades', rank: 'K', faceUp: true },
      { suit: 'hearts', rank: '2', faceUp: true }
    ],
    probability: 0.024
  },
  {
    rank: 'Full House',
    name: 'Full House',
    description: 'Three of a kind plus a pair. Also called a "boat".',
    example: [
      { suit: 'hearts', rank: 'J', faceUp: true },
      { suit: 'diamonds', rank: 'J', faceUp: true },
      { suit: 'clubs', rank: 'J', faceUp: true },
      { suit: 'spades', rank: '7', faceUp: true },
      { suit: 'hearts', rank: '7', faceUp: true }
    ],
    probability: 0.144
  },
  {
    rank: 'Flush',
    name: 'Flush',
    description: 'Five cards of the same suit, not in sequence.',
    example: [
      { suit: 'diamonds', rank: 'A', faceUp: true },
      { suit: 'diamonds', rank: 'J', faceUp: true },
      { suit: 'diamonds', rank: '8', faceUp: true },
      { suit: 'diamonds', rank: '5', faceUp: true },
      { suit: 'diamonds', rank: '2', faceUp: true }
    ],
    probability: 0.197
  },
  {
    rank: 'Straight',
    name: 'Straight',
    description: 'Five consecutive cards of mixed suits.',
    example: [
      { suit: 'hearts', rank: 'Q', faceUp: true },
      { suit: 'diamonds', rank: 'J', faceUp: true },
      { suit: 'clubs', rank: '10', faceUp: true },
      { suit: 'spades', rank: '9', faceUp: true },
      { suit: 'hearts', rank: '8', faceUp: true }
    ],
    probability: 0.392
  },
  {
    rank: 'Three of a Kind',
    name: 'Three of a Kind',
    description: 'Three cards of the same rank. Also called "trips" or "set".',
    example: [
      { suit: 'hearts', rank: '7', faceUp: true },
      { suit: 'diamonds', rank: '7', faceUp: true },
      { suit: 'clubs', rank: '7', faceUp: true },
      { suit: 'spades', rank: 'K', faceUp: true },
      { suit: 'hearts', rank: '3', faceUp: true }
    ],
    probability: 2.11
  },
  {
    rank: 'Two Pair',
    name: 'Two Pair',
    description: 'Two different pairs plus a kicker.',
    example: [
      { suit: 'hearts', rank: 'J', faceUp: true },
      { suit: 'diamonds', rank: 'J', faceUp: true },
      { suit: 'clubs', rank: '5', faceUp: true },
      { suit: 'spades', rank: '5', faceUp: true },
      { suit: 'hearts', rank: 'A', faceUp: true }
    ],
    probability: 4.75
  },
  {
    rank: 'One Pair',
    name: 'One Pair',
    description: 'Two cards of the same rank.',
    example: [
      { suit: 'hearts', rank: '10', faceUp: true },
      { suit: 'spades', rank: '10', faceUp: true },
      { suit: 'clubs', rank: 'K', faceUp: true },
      { suit: 'diamonds', rank: '6', faceUp: true },
      { suit: 'spades', rank: '2', faceUp: true }
    ],
    probability: 42.3
  },
  {
    rank: 'High Card',
    name: 'High Card',
    description: 'No made hand. The highest card wins.',
    example: [
      { suit: 'hearts', rank: 'A', faceUp: true },
      { suit: 'spades', rank: 'Q', faceUp: true },
      { suit: 'clubs', rank: '9', faceUp: true },
      { suit: 'diamonds', rank: '5', faceUp: true },
      { suit: 'hearts', rank: '3', faceUp: true }
    ],
    probability: 50.1
  }
];

const ARTICLES = [
  {
    id: 'article-1',
    title: 'What is Bluffing and When to Apply It',
    content: `Bluffing is a fundamental skill in poker where you bet or raise with a hand that is likely not the best hand. The goal is to make opponents fold better hands.

**When to Bluff:**
- You're in late position against few opponents
- The board texture doesn't hit opponent's likely range
- You've shown strength earlier in the hand
- Your opponent is capable of folding

**Types of Bluffs:**
1. **Pure Bluff**: Betting with no chance to win if called
2. **Semi-Bluff**: Betting with a drawing hand that could improve

**Key Tip:** Bluff sparingly. If you bluff too much, observant opponents will catch on and start calling you down light.`,
    category: 'psychology' as const
  },
  {
    id: 'article-2',
    title: 'Bankroll Management for Beginners',
    content: `Bankroll management is the practice of managing your gambling budget to survive inevitable downswings.

**The Golden Rules:**
1. **Never risk more than 5% of your bankroll in one session**
2. **For cash games: Have at least 20 buy-ins for your stake level**
3. **For tournaments: Have at least 100 buy-ins for your average buy-in**
4. **Move down in stakes if your bankroll drops below the threshold**

**Example Calculation:**
- If you have $1,000 bankroll
- Cash game buy-in should be $50 or less
- Play $0.25/$0.50 or lower stakes

**Warning Signs:**
- Chasing losses
- Playing above your bankroll
- Borrowing money to play

Always remember: Bankroll management keeps you in the game long enough for your skill edge to produce profits.`,
    category: 'strategy' as const
  },
  {
    id: 'article-3',
    title: 'Position: Why the Button Is the Best Seat',
    content: `Position is one of the most important concepts in poker. Your position relative to the dealer button dramatically affects your strategic options.

**Positions (from worst to best):**
1. **Small Blind (SB)**: First to act, must post blind
2. **Big Blind (BB)**: Acts early, posts larger blind
3. **Early Position (UTG, UTG+1)**: Act first post-flop
4. **Middle Position (MP, MP+1)**: Moderate advantage
5. **Late Position (CO, Button)**: Best positions

**Why Position Matters:**
- You see opponents act before you make decisions
- You have more information to make better decisions
- You can steal pots more easily
- You can pot-control more effectively

**Pro Tip:** When in position, you can call with a wider range of hands. Out of position, be more selective with your holdings.`,
    category: 'strategy' as const
  },
  {
    id: 'article-4',
    title: 'Pot Odds: The Math Behind Every Call',
    content: `Pot odds tell you whether a call is mathematically correct based on the size of the pot and the cost of calling.

**Formula:**
Pot Odds = (Amount to Call) / (Pot + Amount to Call)

**Example:**
Pot = $100, Bet to call = $25
Pot Odds = $25 / ($100 + $25) = 25 / 125 = 20%

**Converting to Outs:**
- You need at least 20% equity to make the call profitable
- 20% equity ≈ 10 outs (cards that complete your hand)

**Quick Reference:**
- 9 outs (flush draw) ≈ 35% equity with 2 cards to come
- 8 outs (open-ended straight) ≈ 31% equity
- 4 outs (gutshot straight) ≈ 16% equity

**Rule of 2 and 4:**
- Multiply outs by 2 for turn-to-river
- Multiply outs by 4 for flop-to-river`,
    category: 'math' as const
  }
];

const POKER_FACTS = [
  {
    id: 'fact-1',
    title: 'Historical Origins',
    content: 'Did you know that poker originated in the early 19th century in New Orleans, Louisiana? Originally it was played with a deck of just 20 cards, and strictly 4 players received 5 cards each. The winner was the one with the strongest combination of pairs or four of a kind.',
    category: 'history'
  },
  {
    id: 'fact-2',
    title: 'Dead Man\'s Hand',
    content: 'The legendary "Dead Man\'s Hand" consists of two black Aces and two black Eights (clubs and spades). According to Wild West history, this is exactly what famous cowboy and folk hero James Butler Hickok (Wild Bill) held when he was shot in the back by Jack McCall while playing in a Deadwood saloon in 1876. The fifth card of this hand remains a historical mystery.',
    category: 'legend'
  },
  {
    id: 'fact-3',
    title: 'The Mathematics of Poker',
    content: 'The mathematics of poker is fascinating. In classic Texas Hold\'em, the total number of unique 5-card combinations is exactly 2,598,960. The probability of getting the strongest hand - Royal Flush - is only 0.000154% (1 chance in 649,740 deals). That\'s why professional poker is recognized worldwide as a game of skill, probability theory, and psychological analysis, not just blind luck.',
    category: 'math'
  },
  {
    id: 'fact-4',
    title: 'Longest Poker Game',
    content: 'The longest poker game in history lasted 8 years, 5 months, and 3 days. It took place at the Theater Royal in London between 1880 and 1888. Players came and went, but the game never stopped for over 8 years!',
    category: 'history'
  },
  {
    id: 'fact-5',
    title: 'The First WSOP',
    content: 'The first World Series of Poker was held in 1970 at Binion\'s Horseshoe in Las Vegas. Only 7 players participated, and the winner was elected by vote rather than by tournament play. Johnny Moss was crowned the first World Champion.',
    category: 'history'
  }
];

export const useHandRankings = () => {
  return useMemo(() => HAND_RANKINGS, []);
};

export const useTutorialArticles = () => {
  return useMemo(() => ARTICLES, []);
};

export const usePokerFacts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextFact = useMemo(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % POKER_FACTS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    nextFact;
  }, [nextFact]);

  return {
    currentFact: POKER_FACTS[currentIndex],
    allFacts: POKER_FACTS
  };
};

export const useOddsCalculator = (playerCards: Card[], communityCards: Card[]) => {
  const calculation = useMemo((): OddsCalculation => {
    if (playerCards.length < 2) {
      return {
        winRate: 0,
        flushDraw: 0,
        straightDraw: 0,
        outs: 0,
        potOdds: 0
      };
    }

    // Calculate outs
    const suits = [...playerCards, ...communityCards].map(c => c.suit);
    const ranks = [...playerCards, ...communityCards].map(c => c.rank);

    const suitCounts: Record<string, number> = {};
    suits.forEach(s => suitCounts[s] = (suitCounts[s] || 0) + 1);

    const hasFlushDraw = Object.values(suitCounts).some(c => c === 4);
    const flushDrawPct = hasFlushDraw ? 35 : Object.values(suitCounts).some(c => c >= 3) ? 9.5 : 0;

    // Straight draw detection
    const rankValues = ranks.map(r => {
      const vals: Record<string, number> = { 'A': 14, 'K': 13, 'Q': 12, 'J': 11 };
      return vals[r] || parseInt(r);
    });

    const uniqueRanks = Array.from(new Set(rankValues)).sort((a, b) => a - b);
    let hasStraightDraw = false;

    for (let i = 0; i < uniqueRanks.length - 3; i++) {
      if (uniqueRanks[i + 3] - uniqueRanks[i] <= 4) {
        hasStraightDraw = true;
        break;
      }
    }

    const straightDrawPct = hasStraightDraw ? 31.5 : 0;

    // Estimate win rate based on cards
    let winRate = 15;
    const card1Rank = ranks[0];
    const card2Rank = ranks[1];
    const card1Val = rankValues[0];
    const card2Val = rankValues[1];
    const suited = playerCards[0]?.suit === playerCards[1]?.suit;

    if (card1Rank === card2Rank) {
      winRate = 40 + (card1Val / 14) * 30;
    } else if (suited) {
      winRate += 5;
    }

    if (Math.min(card1Val, card2Val) >= 10) {
      winRate += 10;
    }

    if (Math.max(card1Val, card2Val) >= 12) {
      winRate += 5;
    }

    // Adjust based on community cards
    if (communityCards.length > 0) {
      if (hasFlushDraw) winRate += 15;
      if (hasStraightDraw) winRate += 12;
    }

    const outs = (hasFlushDraw ? 9 : 0) + (hasStraightDraw ? 8 : 0);

    return {
      winRate: Math.min(95, Math.max(5, winRate)),
      flushDraw: flushDrawPct,
      straightDraw: straightDrawPct,
      outs,
      potOdds: 0
    };
  }, [playerCards, communityCards]);

  return calculation;
};

export { HAND_RANKINGS, ARTICLES, POKER_FACTS };
