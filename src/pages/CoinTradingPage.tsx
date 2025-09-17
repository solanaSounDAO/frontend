import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ShareIcon,
  FlagIcon,
  ChatBubbleLeftIcon,
  UsersIcon,
  BanknotesIcon,
  HeartIcon
} from '@heroicons/react/24/outline';

interface CoinData {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  tokenPrice: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  marketCapATH: number;
  holders: number;
  description: string;
  creatorAddress: string;
  creatorUsername: string;
  bondingCurveProgress: number;
  solInvested: number;
  streams: number;
  socialLinks?: {
    twitter?: string;
    tiktok?: string;
  };
}

interface ChartDataPoint {
  time: string;
  price: number;
}

const mockChartData: ChartDataPoint[] = [
  { time: '00:00', price: 12.45 },
  { time: '04:00', price: 13.20 },
  { time: '08:00', price: 12.80 },
  { time: '12:00', price: 14.10 },
  { time: '16:00', price: 15.30 },
  { time: '20:00', price: 16.20 },
  { time: '24:00', price: 17.45 },
];

export default function CoinTradingPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<'chat' | 'trades' | 'holders'>('chat');
  const [timeInterval, setTimeInterval] = useState<'5m' | '1h' | '6h' | '1d'>('1h');
  const [tradeTab, setTradeTab] = useState<'buy' | 'sell'>('buy');
  const [tradeAmount, setTradeAmount] = useState('');
  const [liked, setLiked] = useState(false);

  // Mock data - in real app, fetch based on id
  const coinData: CoinData = {
    id: id || '1',
    title: 'Digital Dreams',
    artist: 'CryptoBeats',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    tokenPrice: 17.45,
    priceChange24h: 15.2,
    volume24h: 50000,
    marketCap: 953415,
    marketCapATH: 2177233,
    holders: 342,
    description: 'A revolutionary blend of electronic beats and blockchain technology 🎵',
    creatorAddress: '7xKX...9pUw',
    creatorUsername: 'CryptoBeats',
    bondingCurveProgress: 65,
    solInvested: 245.8,
    streams: 125000,
    socialLinks: {
      twitter: 'https://twitter.com/cryptobeats',
      tiktok: 'https://tiktok.com/@cryptobeats'
    }
  };


  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(num);
  };

  const handleTrade = () => {
    // Handle trade logic
    console.log(`${tradeTab} ${tradeAmount} tokens`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 z-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link
              to="/trading"
              className="flex items-center text-gray-500 hover:text-gray-900 transition-colors"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Trading
            </Link>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-full transition-colors ${
                liked ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-400 hover:text-red-500'
              }`}
            >
              <HeartIcon className="h-5 w-5" />
            </button>
            <button className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
              <ShareIcon className="h-5 w-5" />
            </button>
            <button className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
              <FlagIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Coin Info & Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Coin Header */}
            <div className="flex items-center space-x-4">
              <img
                src={coinData.coverUrl}
                alt={coinData.title}
                className="w-20 h-20 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">{coinData.title}</h1>
                <p className="text-gray-600 text-lg mb-2">by {coinData.artist}</p>
                <p className="text-gray-700">{coinData.description}</p>

                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                  <span>Created by <span className="text-blue-600">{coinData.creatorAddress}</span></span>
                  {coinData.socialLinks?.twitter && (
                    <a href={coinData.socialLinks.twitter} className="text-blue-500 hover:text-blue-700">
                      Twitter
                    </a>
                  )}
                  {coinData.socialLinks?.tiktok && (
                    <a href={coinData.socialLinks.tiktok} className="text-pink-500 hover:text-pink-700">
                      TikTok
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Price Info */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-3xl font-bold text-gray-900">{formatCurrency(coinData.tokenPrice)}</p>
                  <div className={`flex items-center mt-1 ${
                    coinData.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {coinData.priceChange24h >= 0 ? (
                      <ArrowUpIcon className="h-4 w-4 mr-1" />
                    ) : (
                      <ArrowDownIcon className="h-4 w-4 mr-1" />
                    )}
                    <span className="font-medium">{Math.abs(coinData.priceChange24h).toFixed(1)}%</span>
                    <span className="text-gray-500 ml-2">24h</span>
                  </div>
                </div>

                {/* Time Intervals */}
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                  {(['5m', '1h', '6h', '1d'] as const).map((interval) => (
                    <button
                      key={interval}
                      onClick={() => setTimeInterval(interval)}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        timeInterval === interval
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {interval}
                    </button>
                  ))}
                </div>
              </div>

              {/* Market Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-gray-500 text-sm">Market Cap</p>
                  <p className="text-gray-900 font-semibold">{formatCurrency(coinData.marketCap)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">ATH Market Cap</p>
                  <p className="text-gray-900 font-semibold">{formatCurrency(coinData.marketCapATH)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">24h Volume</p>
                  <p className="text-gray-900 font-semibold">{formatCurrency(coinData.volume24h)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Holders</p>
                  <p className="text-gray-900 font-semibold">{coinData.holders}</p>
                </div>
              </div>

              {/* Simple Chart */}
              <div className="bg-gray-50 rounded-lg p-4 h-64">
                <div className="flex items-end justify-between h-full">
                  {mockChartData.map((point, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                      <div
                        className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-sm w-4"
                        style={{ height: `${(point.price / 20) * 100}%` }}
                      ></div>
                      <span className="text-xs text-gray-500 transform -rotate-45">
                        {point.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bonding Curve Progress */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bonding Curve Progress</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Progress</span>
                  <span className="text-gray-900 font-medium">{coinData.bondingCurveProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                    style={{ width: `${coinData.bondingCurveProgress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{coinData.solInvested} SOL invested</span>
                  <span>{400 - coinData.solInvested} SOL remaining</span>
                </div>
              </div>
            </div>

            {/* Community Tabs */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="flex border-b border-gray-200">
                {(['chat', 'trades', 'holders'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? 'bg-gray-50 text-gray-900 border-b-2 border-blue-500'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      {tab === 'chat' && <ChatBubbleLeftIcon className="h-4 w-4" />}
                      {tab === 'trades' && <BanknotesIcon className="h-4 w-4" />}
                      {tab === 'holders' && <UsersIcon className="h-4 w-4" />}
                      <span className="capitalize">{tab}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="p-6 h-64">
                <p className="text-gray-500 text-center">
                  {activeTab === 'chat' && 'Chat functionality coming soon...'}
                  {activeTab === 'trades' && 'Recent trades will appear here...'}
                  {activeTab === 'holders' && 'Holder information will be displayed here...'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Trading Interface */}
          <div className="space-y-6">
            {/* Trading Card */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Trade Tokens</h3>

              {/* Buy/Sell Tabs */}
              <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setTradeTab('buy')}
                  className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors ${
                    tradeTab === 'buy'
                      ? 'bg-green-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setTradeTab('sell')}
                  className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors ${
                    tradeTab === 'sell'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Sell
                </button>
              </div>

              {/* Trade Amount Input */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (SOL)
                  </label>
                  <input
                    type="number"
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(e.target.value)}
                    placeholder="0.0"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-4 gap-2">
                  {['0.1', '0.5', '1', '5'].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setTradeAmount(amount)}
                      className="py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-md transition-colors border border-gray-300"
                    >
                      {amount} SOL
                    </button>
                  ))}
                </div>

                {/* Estimated Tokens */}
                {tradeAmount && (
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {tradeTab === 'buy' ? 'You receive:' : 'You pay:'}
                      </span>
                      <span className="text-gray-900 font-medium">
                        ~{((parseFloat(tradeAmount) || 0) * 100).toFixed(0)} tokens
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Connect Wallet / Trade Button */}
              <button
                onClick={handleTrade}
                disabled={!tradeAmount || parseFloat(tradeAmount) <= 0}
                className={`w-full py-4 px-4 rounded-lg font-semibold text-white transition-colors ${
                  tradeTab === 'buy'
                    ? 'bg-green-600 hover:bg-green-700 disabled:bg-green-600/50'
                    : 'bg-red-600 hover:bg-red-700 disabled:bg-red-600/50'
                } disabled:cursor-not-allowed`}
              >
                {tradeTab === 'buy' ? 'Buy Tokens' : 'Sell Tokens'}
              </button>

              {/* External Trading Links */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-gray-500 text-sm mb-3">Also available on:</p>
                <div className="space-y-2">
                  <button className="flex items-center justify-between w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                    <span className="text-gray-900 font-medium">MEXC</span>
                    <ArrowUpIcon className="h-4 w-4 text-gray-400 transform rotate-45" />
                  </button>
                  <button className="flex items-center justify-between w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200">
                    <span className="text-gray-900 font-medium">OKX</span>
                    <ArrowUpIcon className="h-4 w-4 text-gray-400 transform rotate-45" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}