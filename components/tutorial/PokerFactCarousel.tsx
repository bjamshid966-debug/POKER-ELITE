'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePokerFacts } from '@/hooks/useTutorial';
import { ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';

export const PokerFactCarousel: React.FC = () => {
  const { currentFact, allFacts } = usePokerFacts();
  const [index, setIndex] = useState(0);

  const goToNext = () => {
    setIndex((prev) => (prev + 1) % allFacts.length);
  };

  const goToPrev = () => {
    setIndex((prev) => (prev - 1 + allFacts.length) % allFacts.length);
  };

  const fact = allFacts[index];

  return (
    <div className="w-full bg-gradient-to-r from-yellow-900 via-amber-900 to-orange-900 rounded-lg p-6 border border-yellow-600 border-opacity-60 shadow-lg overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] animate-pulse" />
      </div>

      {/* Content Container */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-yellow-600 bg-opacity-40 rounded-lg">
            <Lightbulb className="w-5 h-5 text-yellow-300" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-yellow-300">Poker Fact #{index + 1}</h2>
            <p className="text-xs text-yellow-200 opacity-80">{fact.title}</p>
          </div>
        </div>

        {/* Fact Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-black bg-opacity-30 rounded-lg p-4 min-h-20"
          >
            <p className="text-sm text-yellow-100 leading-relaxed">{fact.content}</p>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={goToPrev}
            className="p-2 bg-yellow-600 bg-opacity-40 hover:bg-opacity-60 transition-all rounded-lg border border-yellow-500 border-opacity-50 text-yellow-300 hover:text-yellow-200"
            aria-label="Previous fact"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Progress Dots */}
          <div className="flex gap-2">
            {allFacts.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? 'bg-yellow-400 w-6'
                    : 'bg-yellow-600 bg-opacity-50 w-2 hover:bg-opacity-70'
                }`}
                aria-label={`Go to fact ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="p-2 bg-yellow-600 bg-opacity-40 hover:bg-opacity-60 transition-all rounded-lg border border-yellow-500 border-opacity-50 text-yellow-300 hover:text-yellow-200"
            aria-label="Next fact"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Info Text */}
        <p className="text-xs text-yellow-200 opacity-70 mt-3 text-center">
          Facts auto-rotate every 8 seconds • {index + 1} of {allFacts.length}
        </p>
      </div>
    </div>
  );
};
