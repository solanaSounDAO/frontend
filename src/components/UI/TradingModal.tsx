import React, { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon, ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';

interface SongData {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  tokenPrice: number;
  priceChange24h: number;
}

interface TradingModalProps {
  isOpen: boolean;
  onClose: () => void;
  song: SongData;
  userBalance: number;
  userTokens: number;
}

export default function TradingModal({
  isOpen,
  onClose,
  song,
  userBalance,
  userTokens
}: TradingModalProps) {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [amount] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleTrade = () => {
    // Handle trading logic here
    console.log(`${activeTab} ${quantity} tokens for $${amount}`);
    onClose();
  };

  const calculateTotal = () => {
    const qty = parseFloat(quantity) || 0;
    return (qty * song.tokenPrice).toFixed(2);
  };

  return (
    <Transition appear show={isOpen} as={React.Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={React.Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-gray-900 p-6 text-left align-middle shadow-xl transition-all border border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title as="h3" className="text-lg font-medium text-white">
                    Trade Tokens
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                {/* Song Info */}
                <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-800 rounded-lg">
                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{song.title}</h4>
                    <p className="text-gray-400 text-sm">{song.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium">${song.tokenPrice.toFixed(2)}</p>
                    <div className={`flex items-center text-xs ${song.priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {song.priceChange24h >= 0 ? (
                        <ArrowUpIcon className="h-3 w-3 mr-1" />
                      ) : (
                        <ArrowDownIcon className="h-3 w-3 mr-1" />
                      )}
                      {Math.abs(song.priceChange24h).toFixed(1)}%
                    </div>
                  </div>
                </div>

                {/* Buy/Sell Tabs */}
                <div className="flex space-x-1 mb-6 bg-gray-800 p-1 rounded-lg">
                  <button
                    onClick={() => setActiveTab('buy')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'buy'
                        ? 'bg-green-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setActiveTab('sell')}
                    className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'sell'
                        ? 'bg-red-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Sell
                  </button>
                </div>

                {/* Trading Form */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Total ({activeTab === 'buy' ? 'USD' : 'Tokens'})
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={calculateTotal()}
                        readOnly
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none"
                      />
                      <span className="absolute right-3 top-2 text-gray-400 text-sm">
                        {activeTab === 'buy' ? 'USD' : 'TOKENS'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Balance Info */}
                <div className="bg-gray-800 p-3 rounded-lg mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Available Balance:</span>
                    <span className="text-white">
                      {activeTab === 'buy' ? `$${userBalance.toFixed(2)}` : `${userTokens} tokens`}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={handleTrade}
                  disabled={!quantity || parseFloat(quantity) <= 0}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    activeTab === 'buy'
                      ? 'bg-green-600 hover:bg-green-700 disabled:bg-green-600/50'
                      : 'bg-red-600 hover:bg-red-700 disabled:bg-red-600/50'
                  } text-white disabled:cursor-not-allowed`}
                >
                  {activeTab === 'buy' ? 'Buy Tokens' : 'Sell Tokens'}
                </button>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}