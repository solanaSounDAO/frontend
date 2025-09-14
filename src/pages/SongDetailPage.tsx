import React, { useState } from 'react';
import {
  PlayIcon,
  PauseIcon,
  HeartIcon,
  ShareIcon,
  ChartBarIcon,
  CalendarIcon,
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import TradingModal from '../components/UI/TradingModal';

interface SongData {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  releaseDate: string;
  audioUrl: string;
  coverUrl: string;
  streams: number;
  tokenPrice: number;
  tradeVolume: number;
  priceChange24h: number;
  description: string;
  totalSupply: number;
  circulatingSupply: number;
  holders: number;
}

// Mock song data
const songData: SongData = {
  id: '1',
  title: 'Digital Dreams',
  artist: 'CryptoBeats',
  album: 'Web3 Vibes',
  genre: 'Electronic',
  releaseDate: '2024-01-15',
  audioUrl: '/audio/digital-dreams.mp3',
  coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=600&fit=crop',
  streams: 125000,
  tokenPrice: 12.50,
  tradeVolume: 50000,
  priceChange24h: 15.2,
  description: 'A futuristic electronic masterpiece that captures the essence of digital transformation and the dreams of a connected world.',
  totalSupply: 10000,
  circulatingSupply: 7500,
  holders: 342
};

const priceHistory = [
  { time: '00:00', price: 10.80 },
  { time: '04:00', price: 11.20 },
  { time: '08:00', price: 11.80 },
  { time: '12:00', price: 12.10 },
  { time: '16:00', price: 12.50 },
  { time: '20:00', price: 12.30 },
  { time: '24:00', price: 12.50 }
];

const recentTrades = [
  { type: 'buy', amount: 150, price: 12.50, time: '2 mins ago', user: '0x1234...5678' },
  { type: 'sell', amount: 75, price: 12.45, time: '5 mins ago', user: '0x8765...4321' },
  { type: 'buy', amount: 200, price: 12.48, time: '8 mins ago', user: '0x9876...1234' },
  { type: 'buy', amount: 50, price: 12.52, time: '12 mins ago', user: '0x4321...8765' },
];

export default function SongDetailPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isTradingModalOpen, setIsTradingModalOpen] = useState(false);
  const [activeTimeframe, setActiveTimeframe] = useState('24H');

  const timeframes = ['1H', '24H', '7D', '30D', '1Y'];

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Song Info */}
          <div className="flex space-x-6">
            <div className="relative flex-shrink-0">
              <img
                src={songData.coverUrl}
                alt={`${songData.title} cover`}
                className="w-64 h-64 rounded-lg object-cover shadow-2xl"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-purple-600 hover:bg-purple-700 rounded-full p-4"
                >
                  {isPlaying ? (
                    <PauseIcon className="h-8 w-8 text-white" />
                  ) : (
                    <PlayIcon className="h-8 w-8 text-white ml-1" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded">
                  {songData.genre}
                </span>
              </div>
              
              <div>
                <h1 className="text-4xl font-bold mb-2">{songData.title}</h1>
                <p className="text-xl text-gray-300 mb-1">by {songData.artist}</p>
                <p className="text-gray-400">{songData.album}</p>
              </div>

              <p className="text-gray-300 leading-relaxed">
                {songData.description}
              </p>

              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <div className="flex items-center space-x-1">
                  <CalendarIcon className="h-4 w-4" />
                  <span>{new Date(songData.releaseDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>3:42</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ChartBarIcon className="h-4 w-4" />
                  <span>{formatNumber(songData.streams)} streams</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  {isLiked ? (
                    <HeartSolidIcon className="h-5 w-5 text-red-500" />
                  ) : (
                    <HeartIcon className="h-5 w-5" />
                  )}
                  <span className="text-sm">Like</span>
                </button>
                
                <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                  <ShareIcon className="h-5 w-5" />
                  <span className="text-sm">Share</span>
                </button>
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <div className="mb-6">
              <div className="flex items-baseline space-x-3 mb-2">
                <span className="text-3xl font-bold">${songData.tokenPrice.toFixed(2)}</span>
                <div className={`flex items-center space-x-1 ${songData.priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {songData.priceChange24h >= 0 ? (
                    <ArrowUpIcon className="h-4 w-4" />
                  ) : (
                    <ArrowDownIcon className="h-4 w-4" />
                  )}
                  <span className="text-sm font-medium">
                    {songData.priceChange24h >= 0 ? '+' : ''}{songData.priceChange24h.toFixed(1)}%
                  </span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">24h Volume: ${formatNumber(songData.tradeVolume)}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => setIsTradingModalOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                Buy Tokens
              </button>
              <button
                onClick={() => setIsTradingModalOpen(true)}
                className="bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                Sell Tokens
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Market Cap</span>
                <span className="text-white">${formatNumber(songData.totalSupply * songData.tokenPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Supply</span>
                <span className="text-white">{formatNumber(songData.totalSupply)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Circulating Supply</span>
                <span className="text-white">{formatNumber(songData.circulatingSupply)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Holders</span>
                <span className="text-white">{songData.holders}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Trading Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Price Chart */}
          <div className="lg:col-span-2 bg-gray-900 rounded-xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Price Chart</h3>
              <div className="flex space-x-1 bg-gray-800 rounded-lg p-1">
                {timeframes.map((timeframe) => (
                  <button
                    key={timeframe}
                    onClick={() => setActiveTimeframe(timeframe)}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      activeTimeframe === timeframe
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {timeframe}
                  </button>
                ))}
              </div>
            </div>

            {/* Simple Chart Placeholder */}
            <div className="h-64 bg-gray-800 rounded-lg p-4">
              <div className="h-full flex items-end space-x-2">
                {priceHistory.map((point, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-purple-600 rounded-t"
                    style={{
                      height: `${(point.price / 15) * 100}%`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Recent Trades */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <h3 className="text-xl font-bold mb-6">Recent Trades</h3>
            <div className="space-y-3">
              {recentTrades.map((trade, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${trade.type === 'buy' ? 'bg-green-500' : 'bg-red-500'}`} />
                    <div>
                      <p className="text-sm font-medium text-white">{trade.amount} tokens</p>
                      <p className="text-xs text-gray-400">{trade.user}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">${trade.price}</p>
                    <p className="text-xs text-gray-400">{trade.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trading Modal */}
      <TradingModal
        isOpen={isTradingModalOpen}
        onClose={() => setIsTradingModalOpen(false)}
        song={songData}
        userBalance={1000}
        userTokens={25}
      />
    </div>
  );
}