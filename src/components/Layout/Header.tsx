import React, { useState } from 'react';
import { MagnifyingGlassIcon, Bars3Icon, WalletIcon } from '@heroicons/react/24/outline';
import WalletConnectionModal from '../UI/WalletConnectionModal';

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
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const handleWalletConnect = (walletType: string) => {
    console.log('Connecting to:', walletType);
    // Simulate wallet connection
    setTimeout(() => {
      onWalletConnect();
      setIsWalletModalOpen(false);
    }, 1000);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <a href="/" className="flex items-center space-x-2">
                <img
                  src="/soundao.svg"
                  alt="Soundao"
                  className="h-12 w-auto"
                />
                <h1 className="text-xl font-bold text-gray-900">
                  <span className="text-blue-600">Sound</span>ao
                </h1>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6">
            <a href="/" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Discover
            </a>
            <a href="/trading" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Trading
            </a>
            <a href="/artists" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Artists
            </a>
            <a href="/create" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              Create Music
            </a>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search songs, artists, or tokens..."
                className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm text-gray-900 font-medium">{user.username}</p>
                  <p className="text-xs text-gray-500">
                    {user.tokensOwned} tokens • {user.nftsOwned} NFTs
                  </p>
                </div>
                <a href="/profile">
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="h-8 w-8 rounded-full border border-gray-300 hover:border-blue-500 transition-colors cursor-pointer"
                  />
                </a>
              </div>
            ) : (
              <button
                onClick={() => setIsWalletModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center space-x-2 transition-colors"
              >
                <WalletIcon className="h-4 w-4" />
                <span>Connect Wallet</span>
              </button>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-900 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
              <a href="/" className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-base font-medium">
                Discover
              </a>
              <a href="/trading" className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-base font-medium">
                Trading
              </a>
              <a href="/artists" className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-base font-medium">
                Artists
              </a>
              <a href="/create" className="block text-gray-600 hover:text-gray-900 px-3 py-2 text-base font-medium">
                Create Music
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Wallet Connection Modal */}
      <WalletConnectionModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={handleWalletConnect}
      />
    </header>
  );
}