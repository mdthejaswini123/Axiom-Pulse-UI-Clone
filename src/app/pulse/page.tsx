'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { List, Bookmark, Table, Volume2, Settings, ChevronDown } from 'lucide-react';
import { useAllTokens } from '@/features/tokens/hooks/useTokens';
import { useLivePrices } from '@/features/tokens/hooks/useLivePrices';
import { TokenColumn } from '@/components/organisms/TokenColumn';
import { MobileColumnTabs } from '@/components/organisms/MobileColumnTabs';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { 
  hideToken, 
  setSortBy,
  toggleFilters,
  selectSelectedColumn,
  selectSortConfig,
  selectHiddenTokenIds,
  selectDisplaySettings,
} from '@/features/tokens/tokenSlice';
import { cn } from '@/lib/cn';
import { Token } from '@/features/tokens/token.types';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export default function PulsePage() {
  const dispatch = useAppDispatch();
  const { isMobile } = useBreakpoint();
  
  // Fetch tokens
  const { newPairs, finalStretch, migrated, isLoading } = useAllTokens();
  
  // Enable live price updates
  useLivePrices();
  
  // Redux state
  const selectedColumn = useAppSelector(selectSelectedColumn);
  const sortConfig = useAppSelector(selectSortConfig);
  const hiddenTokenIds = useAppSelector(selectHiddenTokenIds);
  const displaySettings = useAppSelector(selectDisplaySettings);

  // Filter out hidden tokens
  const filterHidden = (tokens: Token[] = []) => {
    if (displaySettings.showHiddenTokens) return tokens;
    return tokens.filter((t) => !hiddenTokenIds.includes(t.id));
  };

  const newPairsFiltered = filterHidden(newPairs.data);
  const finalStretchFiltered = filterHidden(finalStretch.data);
  const migratedFiltered = filterHidden(migrated.data);

  const handleTokenClick = (token: Token) => {
    console.log('Token clicked:', token);
    // TODO: Open token detail modal
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-text-primary">Pulse</h1>
          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <List className="w-5 h-5 text-accent-blue" />
          </button>
          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <span className="text-2xl">🎲</span>
          </button>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button className="hidden lg:flex p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <span className="text-text-tertiary">❓</span>
          </button>

          <button className="flex items-center gap-2 px-3 py-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <List className="w-4 h-4 text-text-tertiary" />
            <span className="text-sm text-text-primary">Display</span>
            <ChevronDown className="w-4 h-4 text-text-tertiary" />
          </button>

          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <Bookmark className="w-5 h-5 text-text-tertiary" />
          </button>

          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <Table className="w-5 h-5 text-text-tertiary" />
          </button>

          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <Volume2 className="w-5 h-5 text-text-tertiary" />
          </button>

          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-text-tertiary" />
          </button>

          <button 
            onClick={() => dispatch(toggleFilters())}
            className="flex items-center gap-2 px-3 py-2 hover:bg-bg-cardHover rounded-lg transition-colors"
          >
            <span className="text-sm text-text-primary">1</span>
            <span className="text-sm text-accent-blue">≡ 0</span>
            <ChevronDown className="w-4 h-4 text-text-tertiary" />
          </button>
        </div>
      </div>

      {/* Mobile: Column Tabs */}
      {isMobile && (
        <MobileColumnTabs
          columns={[
            { id: 'new-pairs', title: 'New Pairs', count: newPairsFiltered.length },
            { id: 'final-stretch', title: 'Final Stretch', count: finalStretchFiltered.length },
            { id: 'migrated', title: 'Migrated', count: migratedFiltered.length },
          ]}
        />
      )}

      {/* Content: Desktop (3 columns) or Mobile (1 column) */}
      <div className={cn(
        'flex-1 overflow-hidden',
        isMobile ? 'block' : 'grid grid-cols-1 lg:grid-cols-3 gap-4'
      )}>
        {isMobile ? (
          // Mobile: Show only selected column
          <div className="h-full">
            {selectedColumn === 'new-pairs' && (
              <TokenColumn
                id="new-pairs"
                title="New Pairs"
                tokens={newPairsFiltered}
                sortBy={sortConfig.sortBy}
                sortDirection={sortConfig.sortDirection}
                onSort={(sortBy) => dispatch(setSortBy(sortBy))}
                onHideToken={(id) => dispatch(hideToken(id))}
                onTokenClick={handleTokenClick}
                isLoading={newPairs.isLoading}
              />
            )}
            {selectedColumn === 'final-stretch' && (
              <TokenColumn
                id="final-stretch"
                title="Final Stretch"
                tokens={finalStretchFiltered}
                sortBy={sortConfig.sortBy}
                sortDirection={sortConfig.sortDirection}
                onSort={(sortBy) => dispatch(setSortBy(sortBy))}
                onHideToken={(id) => dispatch(hideToken(id))}
                onTokenClick={handleTokenClick}
                isLoading={finalStretch.isLoading}
              />
            )}
            {selectedColumn === 'migrated' && (
              <TokenColumn
                id="migrated"
                title="Migrated"
                tokens={migratedFiltered}
                sortBy={sortConfig.sortBy}
                sortDirection={sortConfig.sortDirection}
                onSort={(sortBy) => dispatch(setSortBy(sortBy))}
                onHideToken={(id) => dispatch(hideToken(id))}
                onTokenClick={handleTokenClick}
                isLoading={migrated.isLoading}
              />
            )}
          </div>
        ) : (
          // Desktop: Show all 3 columns
          <>
            <TokenColumn
              id="new-pairs"
              title="New Pairs"
              tokens={newPairsFiltered}
              sortBy={sortConfig.sortBy}
              sortDirection={sortConfig.sortDirection}
              onSort={(sortBy) => dispatch(setSortBy(sortBy))}
              onHideToken={(id) => dispatch(hideToken(id))}
              onTokenClick={handleTokenClick}
              isLoading={newPairs.isLoading}
            />

            <TokenColumn
              id="final-stretch"
              title="Final Stretch"
              tokens={finalStretchFiltered}
              sortBy={sortConfig.sortBy}
              sortDirection={sortConfig.sortDirection}
              onSort={(sortBy) => dispatch(setSortBy(sortBy))}
              onHideToken={(id) => dispatch(hideToken(id))}
              onTokenClick={handleTokenClick}
              isLoading={finalStretch.isLoading}
            />

            <TokenColumn
              id="migrated"
              title="Migrated"
              tokens={migratedFiltered}
              sortBy={sortConfig.sortBy}
              sortDirection={sortConfig.sortDirection}
              onSort={(sortBy) => dispatch(setSortBy(sortBy))}
              onHideToken={(id) => dispatch(hideToken(id))}
              onTokenClick={handleTokenClick}
              isLoading={migrated.isLoading}
            />
          </>
        )}
      </div>
    </div>
  );
}