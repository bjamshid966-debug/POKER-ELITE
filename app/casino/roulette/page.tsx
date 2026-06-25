'use client';

import { useAuthStore, useRouletteStore } from '@/store';
import { Header } from '@/components/layout/Header';
import { RouletteTable } from '@/components/game/RouletteTable';

export default function RoulettePage() {
  const currentUser = useAuthStore(state => state.currentUser);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Please sign in to play</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050510]">
      <Header />

      <div className="pt-24 px-4 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
              European Roulette
            </h1>
            <p className="text-gray-400">Classic 37-number wheel</p>
          </div>

          <RouletteTable />
        </div>
      </div>
    </div>
  );
}
