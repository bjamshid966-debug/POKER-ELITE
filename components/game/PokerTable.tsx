'use client';

import { motion } from 'framer-motion';
import { Player, PokerTable as PokerTableType, GameStage, Card } from '@/types';
import { PlayingCard, CardPlaceholder } from './PlayingCard';
import { useAuthStore } from '@/store';

interface PokerTableProps {
  table: PokerTableType | undefined;
  onSeatClick: (seatIndex: number) => void;
}

export function PokerTable({ table, onSeatClick }: PokerTableProps) {
  if (!table) return null;

  const currentUser = useAuthStore(state => state.currentUser);
  const myPlayer = table.players.find(p => p?.userId === currentUser?.id);
  const isPlaying = table.stage !== 'waiting' && table.stage !== 'finished';

  const getSeatPosition = (index: number): { [key: string]: string } => {
    const positions: Array<{ [key: string]: string }> = [
      { bottom: '5%', left: '50%', transform: 'translateX(-50%)' },
      { bottom: '15%', left: '25%', transform: 'translateX(-50%)' },
      { bottom: '35%', left: '10%', transform: 'translateX(-50%)' },
      { top: '35%', left: '10%', transform: 'translateX(-50%)' },
      { top: '15%', left: '25%', transform: 'translateX(-50%)' },
      { top: '15%', right: '25%', transform: 'translateX(50%)' },
      { top: '35%', right: '10%', transform: 'translateX(50%)' },
      { bottom: '35%', right: '10%', transform: 'translateX(50%)' },
      { bottom: '15%', right: '25%', transform: 'translateX(50%)' }
    ];
    return positions[index] || { bottom: '5%', left: '50%', transform: 'translateX(-50%)' };
  };

  return (
    <div className="relative w-full h-[600px] max-w-5xl mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="poker-table w-[90%] h-[70%] rounded-[50%] relative overflow-hidden">
          <div className="absolute inset-4 border-4 border-[#8b4513] rounded-[50%]" />
          <div className="absolute inset-8 border-2 border-[#ffd700]/30 rounded-[50%]" />

          <CommunityCards
            cards={table.communityCards}
            stage={table.stage}
            pot={table.pots.reduce((sum, p) => sum + p.amount, 0)}
          />

          {table.dealerIndex >= 0 && (
            <DealerButton
              position={getSeatPosition(table.dealerIndex)}
              style="absolute w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-black text-xs border-2 border-gray-400 shadow-lg z-20"
            />
          )}
        </div>
      </div>

      {table.players.map((player, index) => (
        <PokerSeat
          key={index}
          player={player}
          seatIndex={index}
          position={getSeatPosition(index)}
          isDealer={table.dealerIndex === index}
          isSB={table.smallBlindIndex === index}
          isBB={table.bigBlindIndex === index}
          isCurrentPlayer={table.currentPlayerIndex === index}
          isMySeat={player?.userId === currentUser?.id}
          showCards={isPlaying || table.stage === 'showdown' || player?.userId === currentUser?.id}
          onSeatClick={onSeatClick}
        />
      ))}

      {table.winners && table.winners.length > 0 && (
        <WinnerDisplay
          winners={table.winners}
          players={table.players}
        />
      )}
    </div>
  );
}

interface PokerSeatProps {
  player: Player | null;
  seatIndex: number;
  position: { [key: string]: string };
  isDealer: boolean;
  isSB: boolean;
  isBB: boolean;
  isCurrentPlayer: boolean;
  isMySeat: boolean;
  showCards: boolean;
  onSeatClick: (seatIndex: number) => void;
}

function PokerSeat({
  player,
  seatIndex,
  position,
  isDealer,
  isSB,
  isBB,
  isCurrentPlayer,
  isMySeat,
  showCards,
  onSeatClick
}: PokerSeatProps) {
  if (!player) {
    return (
      <motion.button
        onClick={() => onSeatClick(seatIndex)}
        style={position}
        className="w-16 h-16 rounded-full border-2 border-dashed border-yellow-500/50 flex items-center justify-center bg-black/20 hover:bg-yellow-500/20 hover:border-yellow-500 transition-all z-30"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-yellow-500 text-2xl font-bold">+</span>
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      style={{
        ...position,
        opacity: player.isFolded ? 0.4 : 1
      }}
      className={`flex flex-col items-center z-30 ${player.isFolded ? 'grayscale' : ''}`}
    >
      <div className={`relative p-1 pr-2 pl-2 rounded-lg ${
        isCurrentPlayer ? 'animate-winner bg-yellow-500/30' :
        isMySeat ? 'bg-green-500/20' :
        'bg-black/40'
      }`}>
        <div className="flex items-center gap-1">
          <img
            src={player.avatar}
            alt={player.name}
            className="w-8 h-8 rounded-full border-2 border-yellow-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/32';
            }}
          />
          <div>
            <div className="text-xs font-bold text-white truncate max-w-[60px]">
              {player.name}
              {player.isBot && <span className="text-yellow-400 ml-1">*</span>}
            </div>
            <div className="text-[10px] text-neon-green font-bold">
              ${player.chips.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-1 gap-0.5">
          {player.cards.length > 0 ? (
            player.cards.map((card, i) => (
              <PlayingCard
                key={i}
                card={showCards ? card : { ...card, faceUp: false }}
                size="md"
              />
            ))
          ) : (
            <>
              <CardPlaceholder size="md" />
              <CardPlaceholder size="md" />
            </>
          )}
        </div>

        <div className="flex justify-center mt-1">
          <div className="text-xs text-center">
            <div className={`font-bold ${
              player.action === 'fold' ? 'text-red-500' :
              player.action === 'raise' || player.action === 'all-in' ? 'text-green-500' :
              'text-blue-400'
            }`}>
              {player.isFolded ? 'FOLD' :
               player.isAllIn ? 'ALL IN' :
               player.action?.toUpperCase()}
            </div>
            {player.currentBet > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-block bg-yellow-500 text-black px-1.5 py-0.5 rounded text-[10px] font-bold"
              >
                ${player.currentBet}
              </motion.span>
            )}
          </div>
        </div>

        {isSB && (
          <div className="absolute -right-2 top-0 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
            <span className="text-[8px] text-white font-bold">SB</span>
          </div>
        )}
        {isBB && (
          <div className="absolute -right-2 top-0 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
            <span className="text-[8px] text-white font-bold">BB</span>
          </div>
        )}
        {isDealer && (
          <div className="absolute -right-2 bottom-2 w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
            <span className="text-[8px] text-black font-bold">D</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function DealerButton({ position, style }: { position: Record<string, string | undefined>; style?: string }) {
  return (
    <div className={style} style={{
      left: `calc(${position.left ?? '0'} + 80px)`,
      bottom: `calc(${position.bottom ?? '0'} + 40px)`
    }}>
      D
    </div>
  );
}

interface CommunityCardsProps {
  cards: Card[];
  stage: GameStage;
  pot: number;
}

import { Card as CardType } from '@/types';

function CommunityCards({ cards, stage, pot }: CommunityCardsProps) {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map(i => (
          cards[i] ? (
            <PlayingCard
              key={i}
              card={cards[i]}
              size="md"
            />
          ) : (
            <CardPlaceholder key={i} size="md" />
          )
        ))}
      </div>

      {pot > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 bg-black/60 px-3 py-1 rounded-full"
        >
          <div className="chip chip-gold w-6 h-6">
            <span className="text-[8px]">$</span>
          </div>
          <span className="text-neon-green font-bold">
            POT: ${pot.toLocaleString()}
          </span>
        </motion.div>
      )}
    </div>
  );
}

interface WinnerDisplayProps {
  winners: { playerId: string; amount: number; hand: { rank: string; value: number } }[];
  players: (Player | null)[];
}

function WinnerDisplay({ winners, players }: WinnerDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-black/80 px-6 py-3 rounded-lg border-2 border-yellow-500 animate-winner z-50"
    >
      <div className="text-center">
        <div className="text-yellow-400 text-xl font-bold mb-1">WINNER!</div>
        {winners.map((w, i) => {
          const player = players.find(p => p?.id === w.playerId);
          return (
            <div key={i} className="text-white">
              <div className="font-bold">{player?.name}</div>
              <div className="text-neon-green text-lg">${w.amount.toLocaleString()}</div>
              <div className="text-sm text-yellow-300">{w.hand.rank}</div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
