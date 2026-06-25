'use client';

import React, { useState, useRef } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Minimize2, Maximize2, X, GripHorizontal } from 'lucide-react';
import { HandRankings } from './HandRankings';
import { OddsCalculator } from './OddsCalculator';
import { PokerFactCarousel } from './PokerFactCarousel';

type TabType = 'rankings' | 'odds' | 'articles';

interface TabConfig {
  id: TabType;
  label: string;
  icon: string;
}

const TABS: TabConfig[] = [
  { id: 'rankings', label: 'Hand Rankings', icon: '🎴' },
  { id: 'odds', label: 'Odds Calculator', icon: '📊' },
  { id: 'articles', label: 'Strategy Tips', icon: '📖' },
];

export interface SmartHelperProps {
  isVisible?: boolean;
  onClose?: () => void;
}

export const SmartHelper: React.FC<SmartHelperProps> = ({ isVisible = true, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('rankings');
  const [isMinimized, setIsMinimized] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (!isVisible) return null;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'rankings':
        return <HandRankings />;
      case 'odds':
        return <OddsCalculator />;
      case 'articles':
        return <StrategyArticles />;
      default:
        return <HandRankings />;
    }
  };

  return (
    <motion.div
      ref={dragRef}
      drag={!isDragging}
      dragMomentum={false}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="fixed bottom-6 right-6 w-96 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl shadow-2xl border border-slate-700 border-opacity-50 z-50 cursor-grab active:cursor-grabbing"
    >
      {/* Header with Drag Handle */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700 border-opacity-50 bg-gradient-to-r from-slate-900 to-slate-800 rounded-t-xl">
        <div className="flex items-center gap-2 flex-1">
          <GripHorizontal className="w-4 h-4 text-slate-500 flex-shrink-0" />
          <h2 className="text-base font-bold text-white flex-1">Smart Poker Helper</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-slate-200"
            title={isMinimized ? 'Maximize' : 'Minimize'}
          >
            {isMinimized ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Minimize2 className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-red-600 hover:bg-opacity-40 rounded-lg transition-colors text-slate-400 hover:text-red-400"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-3 bg-slate-800 bg-opacity-50 border-b border-slate-700 border-opacity-50">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-700 bg-opacity-50 text-slate-300 hover:bg-opacity-70'
            }`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        animate={{ height: isMinimized ? 0 : 'auto' }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="h-96 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </motion.div>

      {/* Footer Info */}
      <motion.div
        animate={{ height: isMinimized ? 0 : 'auto' }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden border-t border-slate-700 border-opacity-50"
      >
        <div className="px-4 py-3 bg-slate-800 bg-opacity-30 text-xs text-slate-400">
          {activeTab === 'rankings' && (
            <p>💡 Study hand rankings to understand starting hand values.</p>
          )}
          {activeTab === 'odds' && (
            <p>💡 Use odds to make mathematically sound decisions.</p>
          )}
          {activeTab === 'articles' && (
            <p>💡 Learn proven strategies to improve your game.</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Strategy Articles Component
 */
const StrategyArticles: React.FC = () => {
  const { useTutorialArticles } = require('@/hooks/useTutorial');
  const articles = useTutorialArticles?.() || [];
  const [selectedId, setSelectedId] = useState<string>(articles[0]?.id || '');

  const selectedArticle = articles.find((a: any) => a.id === selectedId);

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Article Selector */}
      <div className="flex flex-col gap-2">
        {articles.map((article: any) => (
          <button
            key={article.id}
            onClick={() => setSelectedId(article.id)}
            className={`text-left px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
              selectedId === article.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-700 bg-opacity-40 text-slate-300 hover:bg-opacity-60'
            }`}
          >
            {article.title}
          </button>
        ))}
      </div>

      {/* Article Content */}
      {selectedArticle && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 bg-slate-700 bg-opacity-30 rounded-lg p-3 overflow-y-auto"
        >
          <h3 className="text-sm font-bold text-blue-300 mb-2">{selectedArticle.title}</h3>
          <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
            {selectedArticle.content}
          </div>
        </motion.div>
      )}
    </div>
  );
};
