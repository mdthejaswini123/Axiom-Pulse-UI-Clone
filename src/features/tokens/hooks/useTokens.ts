// ================================
// REACT QUERY HOOKS FOR TOKENS
// ================================

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Token, ColumnType } from '../token.types';
import { generateTokens, updateTokenPrice } from '../mockData';

// Query keys
export const tokenKeys = {
  all: ['tokens'] as const,
  column: (column: ColumnType) => ['tokens', column] as const,
};

// Mock API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fetch tokens for a specific column
const fetchTokens = async (column: ColumnType): Promise<Token[]> => {
  await delay(500); // Simulate network delay
  return generateTokens(column, 20);
};

// Hook to fetch tokens for a column
export const useTokens = (column: ColumnType) => {
  return useQuery({
    queryKey: tokenKeys.column(column),
    queryFn: () => fetchTokens(column),
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // Refetch every minute
  });
};

// Hook to fetch all columns
export const useAllTokens = () => {
  const newPairs = useTokens('new-pairs');
  const finalStretch = useTokens('final-stretch');
  const migrated = useTokens('migrated');

  return {
    newPairs,
    finalStretch,
    migrated,
    isLoading: newPairs.isLoading || finalStretch.isLoading || migrated.isLoading,
    isError: newPairs.isError || finalStretch.isError || migrated.isError,
  };
};

// Hook to refetch a specific column
export const useRefreshTokens = (column: ColumnType) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      return fetchTokens(column);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(tokenKeys.column(column), data);
    },
  });
};