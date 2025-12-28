import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  Token, 
  ColumnType, 
  DisplaySettings, 
  TokenFilters,
  SortBy,
  SortDirection 
} from './token.types';

interface TokensState {
  // UI State
  selectedColumn: ColumnType;
  displaySettings: DisplaySettings;
  filters: TokenFilters;
  sortBy: SortBy;
  sortDirection: SortDirection;
  
  // Hidden tokens
  hiddenTokenIds: string[];
  
  // Mobile UI
  isSidebarOpen: boolean;
  isFiltersOpen: boolean;
  isSearchOpen: boolean;
  isWalletOpen: boolean;
  
  // Theme
  theme: string;
}

const initialState: TokensState = {
  selectedColumn: 'new-pairs',
  displaySettings: {
    showSearchBar: true,
    noDecimals: false,
    showHiddenTokens: false,
    unhideOnMigrated: false,
    circleImages: false,
    showProgressRing: true,
    metricSize: 'small',
    quickBuySize: 'large',
    view: 'list',
  },
  filters: {
    keywords: [],
    excludeKeywords: [],
    protocols: [],
    quoteTokens: ['SOL'],
    hasAudit: false,
    hasSocials: false,
  },
  sortBy: 'age',
  sortDirection: 'desc',
  hiddenTokenIds: [],
  isSidebarOpen: false,
  isFiltersOpen: false,
  isSearchOpen: false,
  isWalletOpen: false,
  theme: 'dark',
};

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    // Column selection
    setSelectedColumn: (state, action: PayloadAction<ColumnType>) => {
      state.selectedColumn = action.payload;
    },
    
    // Display settings
    updateDisplaySettings: (
      state,
      action: PayloadAction<Partial<DisplaySettings>>
    ) => {
      state.displaySettings = { ...state.displaySettings, ...action.payload };
    },
    
    // Filters
    updateFilters: (state, action: PayloadAction<Partial<TokenFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    addProtocolFilter: (state, action: PayloadAction<string>) => {
      if (!state.filters.protocols.includes(action.payload as any)) {
        state.filters.protocols.push(action.payload as any);
      }
    },
    
    removeProtocolFilter: (state, action: PayloadAction<string>) => {
      state.filters.protocols = state.filters.protocols.filter(
        (p) => p !== action.payload
      );
    },
    
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    
    // Sorting
    setSortBy: (state, action: PayloadAction<SortBy>) => {
      if (state.sortBy === action.payload) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortBy = action.payload;
        state.sortDirection = 'desc';
      }
    },
    
    // Hidden tokens
    hideToken: (state, action: PayloadAction<string>) => {
      if (!state.hiddenTokenIds.includes(action.payload)) {
        state.hiddenTokenIds.push(action.payload);
      }
    },
    
    unhideToken: (state, action: PayloadAction<string>) => {
      state.hiddenTokenIds = state.hiddenTokenIds.filter(
        (id) => id !== action.payload
      );
    },
    
    clearHiddenTokens: (state) => {
      state.hiddenTokenIds = [];
    },
    
    // Mobile UI toggles
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    
    toggleFilters: (state) => {
      state.isFiltersOpen = !state.isFiltersOpen;
    },
    
    toggleSearch: (state) => {
      state.isSearchOpen = !state.isSearchOpen;
    },
    
    toggleWallet: (state) => {
      state.isWalletOpen = !state.isWalletOpen;
    },
    
    closeAllModals: (state) => {
      state.isSidebarOpen = false;
      state.isFiltersOpen = false;
      state.isSearchOpen = false;
      state.isWalletOpen = false;
    },
    
    // Theme
    setTheme: (state, action: PayloadAction<string>) => {
      state.theme = action.payload;
    },
  },
});

export const {
  setSelectedColumn,
  updateDisplaySettings,
  updateFilters,
  addProtocolFilter,
  removeProtocolFilter,
  resetFilters,
  setSortBy,
  hideToken,
  unhideToken,
  clearHiddenTokens,
  toggleSidebar,
  toggleFilters,
  toggleSearch,
  toggleWallet,
  closeAllModals,
  setTheme,
} = tokensSlice.actions;

export default tokensSlice.reducer;

// ================================
// SELECTORS
// features/tokens/token.selectors.ts
// ================================

import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/store';

export const selectTokensState = (state: RootState) => state.tokens;

export const selectSelectedColumn = (state: RootState) =>
  state.tokens.selectedColumn;

export const selectDisplaySettings = (state: RootState) =>
  state.tokens.displaySettings;

export const selectFilters = (state: RootState) => state.tokens.filters;

export const selectHiddenTokenIds = (state: RootState) =>
  state.tokens.hiddenTokenIds;

export const selectSortConfig = createSelector(
  [selectTokensState],
  (tokens) => ({
    sortBy: tokens.sortBy,
    sortDirection: tokens.sortDirection,
  })
);

export const selectMobileUIState = createSelector(
  [selectTokensState],
  (tokens) => ({
    isSidebarOpen: tokens.isSidebarOpen,
    isFiltersOpen: tokens.isFiltersOpen,
    isSearchOpen: tokens.isSearchOpen,
    isWalletOpen: tokens.isWalletOpen,
  })
);