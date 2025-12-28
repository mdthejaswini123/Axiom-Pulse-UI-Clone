'use client';

import React from 'react';
import { 
  Search, Bell, Star, Wallet, 
  Menu, Settings, ChevronDown 
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { 
  toggleSearch, 
  toggleSidebar, 
  toggleWallet 
} from '@/features/tokens/tokenSlice';
import { cn } from '@/lib/cn';

export const PulseHeader: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.tokens.theme);

  return (
    <header className="sticky top-0 z-50 bg-bg-base border-b border-border-DEFAULT">
      {/* Main navigation */}
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="hidden md:block text-text-primary font-semibold">
              Axiom
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              'Discover',
              'Pulse',
              'Trackers',
              'Perpetuals',
              'Yield',
              'Vision',
              'Portfolio',
              'Rewards',
            ].map((item) => (
              <a
                key={item}
                href={`/${item.toLowerCase()}`}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm transition-colors',
                  item === 'Pulse'
                    ? 'text-accent-blue bg-accent-blue/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-cardHover'
                )}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Search (desktop) */}
          <button
            onClick={() => dispatch(toggleSearch())}
            className="hidden lg:flex p-2 hover:bg-bg-cardHover rounded-lg transition-colors"
          >
            <Search className="w-5 h-5 text-text-tertiary" />
          </button>

          {/* Network selector */}
          <button className="hidden lg:flex items-center gap-2 px-3 py-2 bg-bg-card hover:bg-bg-cardHover rounded-lg transition-colors">
            <span className="text-sm text-text-primary">SOL</span>
            <ChevronDown className="w-4 h-4 text-text-tertiary" />
          </button>

          {/* Deposit button */}
          <button className="hidden md:block px-4 py-2 bg-accent-blue hover:bg-accent-blueHover text-white rounded-lg text-sm font-medium transition-colors">
            Deposit
          </button>

          {/* Icons */}
          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <Star className="w-5 h-5 text-text-tertiary" />
          </button>

          <button className="p-2 hover:bg-bg-cardHover rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-text-tertiary" />
          </button>

          {/* Wallet */}
          <button
            onClick={() => dispatch(toggleWallet())}
            className="flex items-center gap-2 px-3 py-2 bg-bg-card hover:bg-bg-cardHover rounded-lg transition-colors"
          >
            <Wallet className="w-5 h-5 text-text-tertiary" />
            <span className="hidden md:block text-sm text-text-primary">
              0
            </span>
          </button>

          {/* User menu (mobile: hamburger) */}
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 bg-bg-card hover:bg-bg-cardHover rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-text-tertiary lg:hidden" />
            <div className=" lg:block w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center text-white font-semibold text-sm">
              B7
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};