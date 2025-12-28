// ================================
// MOCK TOKEN DATA GENERATOR
// ================================

import { Token, Platform, ColumnType } from './token.types';

const platforms: Platform[] = [
  'pump',
  'raydium',
  'moonshot',
  'jupiter',
  'bonk',
  'bags',
  'daos.fun',
  'believe',
  'boop',
];

const tokenNames = [
  'Bitcoin',
  'Ethereum',
  'Solana',
  'Pepe',
  'Bonk',
  'Doge',
  'Shiba',
  'WIF',
  'POPCAT',
  'MEW',
  'PNUT',
  'GOAT',
  'MOODENG',
  'CHILLGUY',
  'FARTCOIN',
  'MOTHER',
  'AI16Z',
  'ZEREBRO',
  'GRIFFIN',
  'CHAOS',
];

const tokenSymbols = [
  'BTC',
  'ETH',
  'SOL',
  'PEPE',
  'BONK',
  'DOGE',
  'SHIB',
  'WIF',
  'POP',
  'MEW',
  'PNUT',
  'GOAT',
  'MOODENG',
  'CHILL',
  'FART',
  'MOTHER',
  'AI16Z',
  'ZERO',
  'GRIF',
  'CHAOS',
];

const getRandomElement = <T,>(arr: T[]): T => 
  arr[Math.floor(Math.random() * arr.length)];

const randomBetween = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

const generateTokenImage = (seed: string): string => {
  // Use a placeholder service or local images
  return `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}`;
};

const formatAge = (seconds: number): string => {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
};

export const generateToken = (
  column: ColumnType,
  index: number
): Token => {
  const name = getRandomElement(tokenNames);
  const symbol = getRandomElement(tokenSymbols);
  const platform = getRandomElement(platforms);
  const ageInSeconds = Math.floor(randomBetween(5, 86400));
  
  const baseToken: Token = {
    id: `${column}-${index}-${Date.now()}`,
    address: `${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 6)}`,
    symbol,
    name: `${name} ${Math.random().toString(36).substring(2, 5)}`,
    imageUrl: generateTokenImage(`${name}-${index}`),
    platform,
    column,
    
    marketCap: randomBetween(1000, 10000000),
    volume: randomBetween(100, 1000000),
    price: randomBetween(0.0001, 100),
    
    age: formatAge(ageInSeconds),
    ageInSeconds,
    holders: Math.floor(randomBetween(1, 1000)),
    likes: Math.floor(randomBetween(0, 100)),
    bookmarks: Math.floor(randomBetween(0, 50)),
    comments: Math.floor(randomBetween(0, 20)),
    views: Math.floor(randomBetween(1, 500)),
    
    fee: randomBetween(0.01, 0.1),
    transactions: Math.floor(randomBetween(1, 1000)),
    
    priceChange1m: randomBetween(-50, 100),
    priceChange5m: randomBetween(-50, 100),
    liquidityChange: randomBetween(-30, 50),
    holders24h: randomBetween(-10, 20),
    volume24h: randomBetween(-20, 50),
    
    isVerified: Math.random() > 0.7,
    hasWebsite: Math.random() > 0.5,
    hasTwitter: Math.random() > 0.6,
    hasTelegram: Math.random() > 0.5,
    
    createdAt: new Date(Date.now() - ageInSeconds * 1000),
    updatedAt: new Date(),
  };

  // Add column-specific data
  if (column === 'final-stretch') {
    baseToken.bondingProgress = randomBetween(50, 99);
  }

  if (column === 'migrated') {
    baseToken.migratedAt = new Date(Date.now() - randomBetween(3600, 86400) * 1000);
    baseToken.migratedFrom = getRandomElement(platforms);
    baseToken.isPaid = Math.random() > 0.5;
  }

  return baseToken;
};

export const generateTokens = (
  column: ColumnType,
  count: number
): Token[] => {
  return Array.from({ length: count }, (_, i) => generateToken(column, i));
};

export const generateMockColumns = () => ({
  'new-pairs': generateTokens('new-pairs', 20),
  'final-stretch': generateTokens('final-stretch', 15),
  'migrated': generateTokens('migrated', 25),
});

// Update token with random price change
export const updateTokenPrice = (token: Token): Token => {
  const priceChange = randomBetween(-5, 5);
  const newPrice = Math.max(0.0001, token.price * (1 + priceChange / 100));
  
  return {
    ...token,
    price: newPrice,
    priceChange1m: priceChange,
    priceChange5m: token.priceChange1m,
    volume: token.volume * (1 + randomBetween(-0.05, 0.1)),
    marketCap: newPrice * (token.marketCap / token.price),
    holders: Math.max(1, token.holders + Math.floor(randomBetween(-2, 3))),
    transactions: token.transactions + Math.floor(randomBetween(0, 5)),
    updatedAt: new Date(),
  };
};