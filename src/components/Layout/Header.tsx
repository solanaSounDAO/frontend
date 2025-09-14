import React, { useState } from 'react';
import { MagnifyingGlassIcon, Bars3Icon, WalletIcon } from '@heroicons/react/24/outline';

interface User {
  username: string;
  profileImage: string;
  tokensOwned: number;
  nftsOwned: number;
}

interface HeaderProps {
  user?: User;
  onWalletConnect: () => void;
}

export default function Header({ user, onWalletConnect }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">
                <span className="text-purple-500">Sound</span>ao
              </h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
              Discover
            </a>
            <a href="/trading" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
              Trading
            </a>
            <a href="/artists" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
              Artists
            </a>
            <a href="/create" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
              Create Music
            </a>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search songs, artists, or tokens..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm text-gray-300">{user.username}</p>
                  <p className="text-xs text-gray-500">
                    {user.tokensOwned} tokens • {user.nftsOwned} NFTs
                  </p>
                </div>
                <img
                  src={user.profileImage}
                  alt="Profile"
                  className="h-8 w-8 rounded-full border border-gray-700"
                />
              </div>
            ) : (
              <button
                onClick={onWalletConnect}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2"
              >
                <WalletIcon className="h-4 w-4" />
                <span>Connect Wallet</span>
              </button>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-800">
              <a href="/" className="block text-gray-300 hover:text-white px-3 py-2 text-base font-medium">
                Discover
              </a>
              <a href="/trading" className="block text-gray-300 hover:text-white px-3 py-2 text-base font-medium">
                Trading
              </a>
              <a href="/artists" className="block text-gray-300 hover:text-white px-3 py-2 text-base font-medium">
                Artists
              </a>
              <a href="/create" className="block text-gray-300 hover:text-white px-3 py-2 text-base font-medium">
                Create Music
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}