'use client';

import { useAuthStore, useBlackjackStore } from '@/store';
import { Header } from '@/components/layout/Header';
import { BlackjackTable } from '@/components/game/BlackjackTable';

export default function BlackjackPage() {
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
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Classic Blackjack
            </h1>
            <p className="text-gray-400">Beat the dealer to 21!</p>
          </div>

          <BlackjackTable />
        </div>
      </div>
    </div>
  );
}
