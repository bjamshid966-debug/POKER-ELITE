'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Users,
  AlertTriangle,
  Play,
  PauseCircle,
  Settings
} from 'lucide-react';
import { GameStatus } from '@/types';

interface GameRoom {
  id: string;
  name: string;
  type: 'poker' | 'blackjack' | 'slots';
  status: GameStatus;
  playerCount: number;
  maxCapacity: number;
  minBet: number;
  maxBet: number;
}

const mockRooms: GameRoom[] = [
  {
    id: 'poker-1',
    name: 'Texas Hold\'em Table 1',
    type: 'poker',
    status: 'open',
    playerCount: 6,
    maxCapacity: 9,
    minBet: 1,
    maxBet: 100
  },
  {
    id: 'poker-2',
    name: 'Texas Hold\'em Table 2',
    type: 'poker',
    status: 'open',
    playerCount: 8,
    maxCapacity: 9,
    minBet: 5,
    maxBet: 500
  },
  {
    id: 'blackjack-1',
    name: 'Blackjack Table 1',
    type: 'blackjack',
    status: 'open',
    playerCount: 5,
    maxCapacity: 7,
    minBet: 2,
    maxBet: 200
  },
  {
    id: 'blackjack-2',
    name: 'Blackjack Table 2',
    type: 'blackjack',
    status: 'maintenance',
    playerCount: 0,
    maxCapacity: 7,
    minBet: 2,
    maxBet: 200
  },
  {
    id: 'slots-1',
    name: 'Deluxe Slots Machine 1',
    type: 'slots',
    status: 'open',
    playerCount: 12,
    maxCapacity: 20,
    minBet: 0.1,
    maxBet: 50
  },
  {
    id: 'slots-2',
    name: 'Classic Slots Machine 2',
    type: 'slots',
    status: 'closed',
    playerCount: 0,
    maxCapacity: 20,
    minBet: 0.1,
    maxBet: 50
  }
];

export default function RoomControl() {
  const [rooms, setRooms] = useState<GameRoom[]>(mockRooms);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<GameRoom | null>(null);

  const toggleRoomStatus = (roomId: string) => {
    setRooms(rooms.map(room => {
      if (room.id === roomId) {
        const nextStatus: GameStatus =
          room.status === 'open'
            ? 'closed'
            : room.status === 'closed'
              ? 'maintenance'
              : 'open';
        return { ...room, status: nextStatus };
      }
      return room;
    }));
  };

  const handleEmergencyShutdown = () => {
    setEmergencyMode(!emergencyMode);
    if (!emergencyMode) {
      setRooms(rooms.map(room => ({ ...room, status: 'closed' as const })));
    } else {
      setRooms(rooms.map(room => ({ ...room, status: 'open' as const })));
    }
  };

  const getStatusColor = (status: GameStatus) => {
    switch (status) {
      case 'open':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'closed':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'maintenance':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'paused':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
    }
  };

  const getStatusIcon = (status: GameStatus) => {
    switch (status) {
      case 'open':
        return <Play className="w-4 h-4" />;
      case 'closed':
        return <PauseCircle className="w-4 h-4" />;
      case 'maintenance':
        return <Settings className="w-4 h-4" />;
      case 'paused':
        return <PauseCircle className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'poker':
        return 'bg-purple-500/20 text-purple-300';
      case 'blackjack':
        return 'bg-blue-500/20 text-blue-300';
      case 'slots':
        return 'bg-yellow-500/20 text-yellow-300';
      default:
        return 'bg-slate-500/20 text-slate-300';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const roomVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      {/* Emergency Controls */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-lg p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            <div>
              <h3 className="font-bold text-white">Emergency Controls</h3>
              <p className="text-sm text-red-300/80">
                Immediately close all game rooms
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEmergencyShutdown}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
              emergencyMode
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            <Zap className="w-5 h-5" />
            {emergencyMode ? 'RESUME ALL' : 'SHUTDOWN ALL'}
          </motion.button>
        </div>
      </motion.div>

      {/* Room Stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Total Players</p>
          <p className="text-2xl font-bold text-white">
            {rooms.reduce((sum, r) => sum + r.playerCount, 0)}
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Open Rooms</p>
          <p className="text-2xl font-bold text-green-400">
            {rooms.filter(r => r.status === 'open').length}
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Maintenance</p>
          <p className="text-2xl font-bold text-yellow-400">
            {rooms.filter(r => r.status === 'maintenance').length}
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Closed</p>
          <p className="text-2xl font-bold text-red-400">
            {rooms.filter(r => r.status === 'closed').length}
          </p>
        </div>
      </motion.div>

      {/* Rooms Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence>
          {rooms.map(room => (
            <motion.div
              key={room.id}
              variants={roomVariants}
              exit={{ opacity: 0, y: -20 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedRoom(room)}
              className="bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 rounded-lg p-6 cursor-pointer transition group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-white group-hover:text-purple-300 transition">
                    {room.name}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">{`ID: ${room.id}`}</p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(
                    room.type
                  )}`}
                >
                  {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
                </span>
              </div>

              {/* Status Badge */}
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border mb-4 ${getStatusColor(
                  room.status
                )}`}
              >
                {getStatusIcon(room.status)}
                {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
              </div>

              {/* Stats */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Players</span>
                  <span className="font-mono text-white">
                    {room.playerCount}/{room.maxCapacity}
                  </span>
                </div>

                <div className="w-full bg-slate-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(room.playerCount / room.maxCapacity) * 100}%`
                    }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                  />
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Bet Range</span>
                  <span className="font-mono text-white">
                    ${room.minBet} - ${room.maxBet}
                  </span>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleRoomStatus(room.id);
                  }}
                  disabled={emergencyMode}
                  className={`w-full py-2 rounded-lg font-semibold transition disabled:opacity-50 ${
                    room.status === 'open'
                      ? 'bg-red-500/20 hover:bg-red-500/30 text-red-300'
                      : 'bg-green-500/20 hover:bg-green-500/30 text-green-300'
                  }`}
                >
                  {room.status === 'open'
                    ? 'Close Room'
                    : room.status === 'closed'
                      ? 'Open Room'
                      : 'Resume'}
                </motion.button>

                <div className="flex gap-2">
                  <button
                    className="flex-1 py-2 px-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg text-sm font-semibold transition"
                  >
                    Settings
                  </button>
                  <button
                    className="flex-1 py-2 px-3 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm font-semibold transition"
                  >
                    View
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Room Details Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRoom(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 border border-purple-500/20 rounded-2xl p-8 w-full max-w-md shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-white mb-6">
                {selectedRoom.name}
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-400">Type</span>
                  <span className="text-white font-medium">
                    {selectedRoom.type.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="text-white font-medium">
                    {selectedRoom.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Players</span>
                  <span className="text-white font-medium">
                    {selectedRoom.playerCount}/{selectedRoom.maxCapacity}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Min Bet</span>
                  <span className="text-white font-medium">
                    ${selectedRoom.minBet}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Max Bet</span>
                  <span className="text-white font-medium">
                    ${selectedRoom.maxBet}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedRoom(null)}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
