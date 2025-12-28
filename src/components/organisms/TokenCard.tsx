'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { 
  Copy, Link, Search, User, ThumbsUp, Heart, 
  Star, Eye, Edit, TrendingUp, TrendingDown 
} from 'lucide-react';
import { Token } from '@/features/tokens/token.types';
import { cn } from '@/lib/cn';

interface TokenCardProps {
  token: Token;
  onHide?: (tokenId: string) => void;
  onClick?: (token: Token) => void;
}

export const TokenCard = memo(({ token, onHide, onClick }: TokenCardProps) => {
  const handleCopyAddress = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(token.address);
  };

  const formatNumber = (num: number, compact = true) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num.toFixed(compact ? 0 : 2)}`;
  };

  const formatPercent = (val: number) => {
    const sign = val > 0 ? '+' : '';
    return `${sign}${val.toFixed(0)}%`;
  };

  const getPercentColor = (val: number) => {
    if (val > 0) return 'text-(--color-accent-green)';
    if (val < 0) return 'text-(--color-accent-red)';
    return 'text-(--color-text-tertiary)';
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      onClick={() => onClick?.(token)}
      className={cn(
        'relative bg-(--color-bg-card) rounded-lg p-3',
        'border border-(--color-border)',
        'hover:bg-(--color-bg-card-hover) hover:border-(--color-border-hover)',
        'hover:shadow-(--shadow-card-hover)',
        'transition-all duration-200 cursor-pointer group'
      )}
    >
      {/* Top row: Avatar, Name, MC, Volume */}
      <div className="flex items-start gap-3 mb-2">
        {/* Avatar with platform badge */}
        <div className="relative shrink-0">
          <img
            src={token.imageUrl}
            alt={token.name}
            className="w-12 h-12 rounded-lg border border-(--color-border)"
          />
          {/* Platform badge */}
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-(--color-bg-panel) rounded-full flex items-center justify-center border border-(--color-border)">
            <div className="w-3 h-3 rounded-full bg-(--color-accent-green)" />
          </div>
          {token.isVerified && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-(--color-accent-blue) rounded-full flex items-center justify-center">
              <div className="w-2 h-2 text-white text-[10px] leading-none">✓</div>
            </div>
          )}
        </div>

        {/* Name and info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-(--color-text-primary) text-sm truncate">
              {token.name}
            </h3>
            <span className="text-(--color-text-tertiary) text-xs">{token.symbol}</span>
            <button
              onClick={handleCopyAddress}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Copy className="w-3 h-3 text-(--color-text-tertiary) hover:text-(--color-text-primary)" />
            </button>
          </div>

          {/* Age badge and icons */}
          <div className="flex items-center gap-1.5 text-xs flex-wrap">
            <span className="px-1.5 py-0.5 bg-(--color-accent-green)/15 text-(--color-accent-green) rounded font-medium">
              {token.age}
            </span>
            {token.hasWebsite && (
              <Edit className="w-3 h-3 text-(--color-text-tertiary)" />
            )}
            <Link className="w-3 h-3 text-(--color-text-tertiary)" />
            <Search className="w-3 h-3 text-(--color-text-tertiary)" />
            <User className="w-3 h-3 text-(--color-text-tertiary)" />
            <span className="text-(--color-text-tertiary)">{token.holders}</span>
            <ThumbsUp className="w-3 h-3 text-(--color-text-tertiary)" />
            <span className="text-(--color-text-tertiary)">{token.likes}</span>
            <Heart className="w-3 h-3 text-(--color-text-tertiary)" />
            <span className="text-(--color-text-tertiary)">{token.bookmarks}</span>
            <Star className="w-3 h-3 text-(--color-text-tertiary)" />
            <span className="text-(--color-text-tertiary)">{token.comments}/1</span>
            <Eye className="w-3 h-3 text-(--color-text-tertiary)" />
            <span className="text-(--color-text-tertiary)">{token.views}</span>
          </div>
        </div>

        {/* Right side: MC and Volume */}
        <div className="text-right shrink-0">
          <div className="text-xs text-(--color-text-tertiary) mb-0.5">
            <span className="mr-1">MC</span>
            <span className="text-(--color-accent-blue) font-semibold">
              {formatNumber(token.marketCap)}
            </span>
          </div>
          <div className="text-xs text-(--color-text-tertiary)">
            <span className="mr-1">V</span>
            <span className="text-(--color-text-primary) font-semibold">
              {formatNumber(token.volume)}
            </span>
          </div>
        </div>
      </div>

      {/* Fee and TX info bar */}
      <div className="flex items-center gap-2 text-xs text-(--color-text-tertiary) mb-2">
        <span>F</span>
        <span className="text-(--color-accent-blue)">≡ {token.fee.toFixed(2)}</span>
        <span>TX</span>
        <span className="text-(--color-text-primary)">{token.transactions}</span>
        <div className="flex-1 h-0.5 bg-(--color-border) rounded" />
      </div>

      {/* Metrics row */}
      <div className="flex items-center gap-3 text-xs flex-wrap">
        <div className={cn('flex items-center gap-1', getPercentColor(token.priceChange1m))}>
          {token.priceChange1m > 0 ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{formatPercent(token.priceChange1m)}</span>
        </div>

        <div className="flex items-center gap-1 text-(--color-accent-blue)">
          <span className="text-[10px]">🔵</span>
          <span>DS</span>
          <span className="text-(--color-text-primary)">{token.age}</span>
        </div>

        <div className={cn('flex items-center gap-1', getPercentColor(token.priceChange5m))}>
          {token.priceChange5m > 0 ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{formatPercent(token.priceChange5m)}</span>
        </div>

        <div className={cn('flex items-center gap-1', getPercentColor(token.liquidityChange))}>
          <span className="text-[10px]">🔒</span>
          <span>{formatPercent(token.liquidityChange)}</span>
        </div>

        <div className={cn('flex items-center gap-1', getPercentColor(token.volume24h))}>
          <TrendingUp className="w-3 h-3" />
          <span>{formatPercent(token.volume24h)}</span>
        </div>
      </div>

      {/* Bonding progress bar (Final Stretch only) */}
      {token.bondingProgress !== undefined && (
        <div className="mt-2 h-1 bg-(--color-border) rounded-full overflow-hidden">
          <div
            className="h-full bg-(--color-accent-green) transition-all duration-300"
            style={{ width: `${token.bondingProgress}%` }}
          />
        </div>
      )}

      {/* Platform tag (bottom left) */}
      <div className="absolute bottom-2 left-2 text-xs text-(--color-text-tertiary)">
        {token.platform}
      </div>

      {/* SOL badge (if applicable) */}
      {token.isPaid && (
        <div className="absolute bottom-2 right-2">
          <span className="px-2 py-0.5 bg-(--color-accent-blue)/15 text-(--color-accent-blue) rounded text-xs font-medium">
            ⚡ 0 SOL
          </span>
        </div>
      )}

      {/* Hide token button */}
      {onHide && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onHide(token.id);
          }}
          className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity bg-(--color-bg-modal)/80 backdrop-blur px-2 py-1 rounded text-xs text-(--color-text-secondary) hover:text-(--color-text-primary)"
        >
          Hide token
        </button>
      )}
    </motion.div>
  );
});

TokenCard.displayName = 'TokenCard';