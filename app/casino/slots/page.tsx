'use client';

import { useAuthStore, useSlotsStore } from '@/store';
import { Header } from '@/components/layout/Header';
import { SlotMachine } from '@/components/game/SlotMachine';

export default function SlotsPage() {
  const currentUser = useAuthStore(state => state.currentUser);
  const { machines, spin, setBet, setPaylines, currentMachineId } = useSlotsStore();

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Please sign in to play</p>
      </div>
    );
  }

  const machine = machines[0];

  return (
    <div className="min-h-screen bg-[#050510]">
      <Header />

      <div className="pt-24 px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Lucky Seven Slots
            </h1>
            <p className="text-gray-400">Spin to win big!</p>
          </div>

          <SlotMachine machineId={currentMachineId} />
        </div>
      </div>
    </div>
  );
}
