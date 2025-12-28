'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, List, RefreshCw, Settings } from 'lucide-react';
import { Token, ColumnType, SortBy } from '@/features/tokens/token.types';
import { TokenCard } from './TokenCard';
import { cn } from '@/lib/cn';

interface TokenColumnProps {
  id: ColumnType;
  title: string;
  tokens: Token[];
  sortBy: SortBy;
  sortDirection: 'asc' | 'desc';
  onSort: (sortBy: SortBy) => void;
  onHideToken?: (tokenId: string) => void;
  onTokenClick?: (token: Token) => void;
  isLoading?: boolean;
}

export const TokenColumn: React.FC<TokenColumnProps> = ({
  id,
  title,
  tokens,
  sortBy,
  sortDirection,
  onSort,
  onHideToken,
  onTokenClick,
  isLoading = false,
}) => {
  // Sort tokens
  const sortedTokens = useMemo(() => {
    const sorted = [...tokens].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'age':
          comparison = a.ageInSeconds - b.ageInSeconds;
          break;
        case 'marketCap':
          comparison = a.marketCap - b.marketCap;
          break;
        case 'volume':
          comparison = a.volume - b.volume;
          break;
        case 'holders':
          comparison = a.holders - b.holders;
          break;
        case 'priceChange':
          comparison = a.priceChange1m - b.priceChange1m;
          break;
        case 'bondingProgress':
          comparison = (a.bondingProgress || 0) - (b.bondingProgress || 0);
          break;
        default:
          comparison = 0;
      }
      
      return sortDirection === 'desc' ? -comparison : comparison;
    });
    
    return sorted;
  }, [tokens, sortBy, sortDirection]);

  return (
    <div className="flex flex-col h-full">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border-DEFAULT">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          
          {/* Counter with lightning icon */}
          <div className="flex items-center gap-1 text-text-tertiary text-sm">
            <Zap className="w-4 h-4" />
            <span>{tokens.length}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* View toggle */}
          <button
            className="p-1.5 hover:bg-bg-cardHover rounded transition-colors"
            title="Toggle view"
          >
            <List className="w-4 h-4 text-text-tertiary" />
          </button>

          {/* Preset filters P1, P2, P3 */}
          <div className="flex items-center gap-1">
            {['P1', 'P2', 'P3'].map((preset) => (
              <button
                key={preset}
                className={cn(
                  'px-2 py-1 text-xs rounded transition-colors',
                  'text-text-tertiary hover:text-accent-blue',
                  'hover:bg-bg-cardHover'
                )}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Refresh button */}
          <button
            className="p-1.5 hover:bg-bg-cardHover rounded transition-colors group"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4 text-text-tertiary group-hover:rotate-180 transition-transform duration-300" />
          </button>

          {/* Settings */}
          <button
            className="p-1.5 hover:bg-bg-cardHover rounded transition-colors"
            title="Column settings"
          >
            <Settings className="w-4 h-4 text-text-tertiary" />
          </button>
        </div>
      </div>

      {/* Token List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {isLoading ? (
          // Loading skeleton
          <>
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-32 bg-bg-card rounded-lg animate-pulse"
              />
            ))}
          </>
        ) : (
          <AnimatePresence mode="popLayout">
            {sortedTokens.map((token, index) => (
              <motion.div
                key={token.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  layout: { type: 'spring', stiffness: 500, damping: 30 },
                  opacity: { duration: 0.15 },
                }}
                style={{ zIndex: sortedTokens.length - index }}
              >
                <TokenCard
                  token={token}
                  onHide={onHideToken}
                  onClick={onTokenClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {!isLoading && tokens.length === 0 && (
          <div className="flex items-center justify-center h-64 text-text-tertiary">
            No tokens found
          </div>
        )}
      </div>
    </div>
  );
};

// Custom scrollbar styles (add to globals.css)
// .custom-scrollbar::-webkit-scrollbar {
//   width: 6px;
// }
// .custom-scrollbar::-webkit-scrollbar-track {
//   background: transparent;
// }
// .custom-scrollbar::-webkit-scrollbar-thumb {
//   background: #1F2937;
//   border-radius: 3px;
// }
// .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//   background: #374151;
// }