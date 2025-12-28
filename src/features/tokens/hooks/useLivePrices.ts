// LIVE PRICE UPDATES (Mock WebSocket)

'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Token, ColumnType } from '../token.types';
import { updateTokenPrice } from '../mockData';
import { tokenKeys } from './useTokens';

// Configuration
const UPDATE_INTERVAL_MS = 3000; // Update every 3 seconds
const TOKENS_TO_UPDATE = 3; // Update 3 random tokens per interval
const ENABLE_LIVE_UPDATES = true; // Set to false to disable

export const useLivePrices = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!ENABLE_LIVE_UPDATES) return;

    const updateRandomTokens = () => {
      const columns: ColumnType[] = ['new-pairs', 'final-stretch', 'migrated'];

      columns.forEach((column) => {
        // Get current tokens from cache
        const cachedTokens = queryClient.getQueryData<Token[]>(
          tokenKeys.column(column)
        );

        if (!cachedTokens || cachedTokens.length === 0) return;

        // Select random tokens to update
        const indicesToUpdate = Array.from(
          { length: Math.min(TOKENS_TO_UPDATE, cachedTokens.length) },
          () => Math.floor(Math.random() * cachedTokens.length)
        );

        // Update selected tokens
        const updatedTokens = cachedTokens.map((token, index) => {
          if (indicesToUpdate.includes(index)) {
            return updateTokenPrice(token);
          }
          return token;
        });

        // Update cache
        queryClient.setQueryData(tokenKeys.column(column), updatedTokens);
      });
    };

    // Start interval
    const intervalId = setInterval(updateRandomTokens, UPDATE_INTERVAL_MS);

    // Cleanup
    return () => clearInterval(intervalId);
  }, [queryClient]);
};

