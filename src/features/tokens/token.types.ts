// ================================
// TOKEN DATA TYPES
// ================================

export type Platform = 
  | 'pump'
  | 'raydium' 
  | 'moonshot'
  | 'jupiter'
  | 'bonk'
  | 'bags'
  | 'daos.fun'
  | 'believe'
  | 'boop'
  | 'candle'
  | 'sugar'
  | 'heaven'
  | 'orca'
  | 'meteora';

export type ColumnType = 'new-pairs' | 'final-stretch' | 'migrated';

export interface Token {
  id: string;
  address: string;
  symbol: string;
  name: string;
  imageUrl: string;
  platform: Platform;
  column: ColumnType;
  
  // Metrics
  marketCap: number;
  volume: number;
  price: number;
  
  // Stats
  age: string; // "5s", "3m", "1h", "2d"
  ageInSeconds: number; // For sorting
  holders: number;
  likes: number;
  bookmarks: number;
  comments: number;
  views: number;
  
  // Trading info
  fee: number; // e.g., 0.02
  transactions: number;
  bondingProgress?: number; // 0-100 for Final Stretch
  
  // Percentage changes (can be positive or negative)
  priceChange1m: number;
  priceChange5m: number;
  liquidityChange: number;
  holders24h: number;
  volume24h: number;
  
  // Additional metrics for different columns
  circulatingSupply?: number;
  totalSupply?: number;
  
  // Flags
  isVerified?: boolean;
  hasWebsite?: boolean;
  hasTwitter?: boolean;
  hasTelegram?: boolean;
  hasDiscord?: boolean;
  isRugged?: boolean;
  isFrozen?: boolean;
  isPaid?: boolean; // Migrated column
  
  // Migration data
  migratedAt?: Date;
  migratedFrom?: Platform;
  
  // Display flags
  isHidden?: boolean;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenColumn {
  id: ColumnType;
  title: string;
  tokens: Token[];
  count: number;
}

// Filter state
export interface TokenFilters {
  keywords: string[];
  excludeKeywords: string[];
  protocols: Platform[];
  quoteTokens: string[];
  minMarketCap?: number;
  maxMarketCap?: number;
  minVolume?: number;
  minHolders?: number;
  hasAudit?: boolean;
  hasSocials?: boolean;
}

// Display settings
export interface DisplaySettings {
  showSearchBar: boolean;
  noDecimals: boolean;
  showHiddenTokens: boolean;
  unhideOnMigrated: boolean;
  circleImages: boolean;
  showProgressRing: boolean;
  metricSize: 'small' | 'large';
  quickBuySize: 'small' | 'large' | 'mega' | 'ultra';
  view: 'list' | 'compact';
}

// Sorting
export type SortBy = 
  | 'age'
  | 'marketCap'
  | 'volume'
  | 'holders'
  | 'priceChange'
  | 'bondingProgress';

export type SortDirection = 'asc' | 'desc';

// Price update event
export interface PriceUpdate {
  tokenId: string;
  price: number;
  priceChange: number;
  volume: number;
  marketCap: number;
  holders: number;
}

// WebSocket message types
export type WSMessageType = 
  | 'price_update'
  | 'new_token'
  | 'token_migrated'
  | 'token_bonding_update';

export interface WSMessage {
  type: WSMessageType;
  data: PriceUpdate | Token;
  timestamp: number;
}