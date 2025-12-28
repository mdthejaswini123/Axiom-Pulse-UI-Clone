// MOBILE COLUMN TABS
// components/organisms/MobileColumnTabs.tsx
// ================================

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSelectedColumn, selectSelectedColumn } from '@/features/tokens/tokenSlice';
import { ColumnType } from '@/features/tokens/token.types';
import { cn } from '@/lib/cn';
import { Zap } from 'lucide-react';

interface Column {
  id: ColumnType;
  title: string;
  count: number;
}

interface MobileColumnTabsProps {
  columns: Column[];
}

export const MobileColumnTabs: React.FC<MobileColumnTabsProps> = ({ columns }) => {
  const dispatch = useAppDispatch();
  const selectedColumn = useAppSelector(selectSelectedColumn);

  return (
    <div className="mb-4 -mx-4 px-4 overflow-x-auto hide-scrollbar">
      <div className="flex gap-2 min-w-max pb-2">
        {columns.map((column) => (
          <button
            key={column.id}
            onClick={() => dispatch(setSelectedColumn(column.id))}
            className={cn(
              'relative px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
              selectedColumn === column.id
                ? 'text-accent-blue bg-accent-blue/10'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg-cardHover'
            )}
          >
            <div className="flex items-center gap-2">
              <span>{column.title}</span>
              <div className="flex items-center gap-1 text-xs">
                <Zap className="w-3 h-3" />
                <span>{column.count}</span>
              </div>
            </div>
            
            {selectedColumn === column.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-blue"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};