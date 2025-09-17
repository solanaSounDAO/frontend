import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  FireIcon,
  TrophyIcon,
  PlayIcon,
  PauseIcon
} from '@heroicons/react/24/outline';
import AnimatedNumber from '../components/UI/AnimatedNumber';

interface TradingData {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  tokenPrice: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  streams: number;
  holders: number;
  bondingCurveProgress: number;
  solInvested: number;
  targetMarketCap: number;
}

const tradingData: TradingData[] = [
  {
    id: '1',
    title: 'Digital Dreams',
    artist: 'CryptoBeats',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    tokenPrice: 12.50,
    priceChange24h: 15.2,
    volume24h: 50000,
    marketCap: 125000,
    streams: 125000,
    holders: 342,
    bondingCurveProgress: 65,
    solInvested: 245.8,
    targetMarketCap: 200000
  },
  {
    id: '2',
    title: 'NFT Nights',
    artist: 'TokenMaster',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tokenPrice: 18.90,
    priceChange24h: 22.7,
    volume24h: 75000,
    marketCap: 189000,
    streams: 210000,
    holders: 567,
    bondingCurveProgress: 85,
    solInvested: 340.5,
    targetMarketCap: 220000
  },
  {
    id: '3',
    title: 'Blockchain Boogie',
    artist: 'DecentralizeThis',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tokenPrice: 8.75,
    priceChange24h: -3.1,
    volume24h: 32000,
    marketCap: 87500,
    streams: 89000,
    holders: 234,
    bondingCurveProgress: 42,
    solInvested: 168.0,
    targetMarketCap: 150000
  },
  {
    id: '4',
    title: 'Solar Punk',
    artist: 'EcoBeats',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    tokenPrice: 24.50,
    priceChange24h: 45.2,
    volume24h: 125000,
    marketCap: 245000,
    streams: 350000,
    holders: 789,
    bondingCurveProgress: 92,
    solInvested: 368.0,
    targetMarketCap: 270000
  },
  {
    id: '5',
    title: 'Quantum Jazz',
    artist: 'FutureSound',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    tokenPrice: 16.80,
    priceChange24h: 32.1,
    volume24h: 68000,
    marketCap: 168000,
    streams: 187000,
    holders: 445,
    bondingCurveProgress: 78,
    solInvested: 312.0,
    targetMarketCap: 210000
  },
  {
    id: '6',
    title: 'Neon Rhapsody',
    artist: 'SynthWave',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    tokenPrice: 9.45,
    priceChange24h: -8.2,
    volume24h: 28000,
    marketCap: 94500,
    streams: 67000,
    holders: 189,
    bondingCurveProgress: 35,
    solInvested: 142.3,
    targetMarketCap: 120000
  },
  {
    id: '7',
    title: 'Metaverse Melody',
    artist: 'VirtualVibes',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    tokenPrice: 31.20,
    priceChange24h: 67.8,
    volume24h: 180000,
    marketCap: 312000,
    streams: 420000,
    holders: 892,
    bondingCurveProgress: 96,
    solInvested: 485.7,
    targetMarketCap: 350000
  },
  {
    id: '8',
    title: 'Bass Drop Revolution',
    artist: 'DeepBeats',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    tokenPrice: 14.75,
    priceChange24h: 18.9,
    volume24h: 62000,
    marketCap: 147500,
    streams: 156000,
    holders: 423,
    bondingCurveProgress: 72,
    solInvested: 289.1,
    targetMarketCap: 190000
  },
  {
    id: '9',
    title: 'Cosmic Trap',
    artist: 'SpaceBeats',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tokenPrice: 6.30,
    priceChange24h: -12.4,
    volume24h: 19000,
    marketCap: 63000,
    streams: 45000,
    holders: 156,
    bondingCurveProgress: 28,
    solInvested: 98.5,
    targetMarketCap: 80000
  },
  {
    id: '10',
    title: 'Holographic Harmonies',
    artist: 'DigitalDreamer',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    tokenPrice: 22.85,
    priceChange24h: 42.3,
    volume24h: 95000,
    marketCap: 228500,
    streams: 298000,
    holders: 612,
    bondingCurveProgress: 88,
    solInvested: 376.2,
    targetMarketCap: 250000
  },
  {
    id: '11',
    title: 'Ethereum Electronica',
    artist: 'ChainMelody',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    tokenPrice: 19.60,
    priceChange24h: 28.7,
    volume24h: 78000,
    marketCap: 196000,
    streams: 234000,
    holders: 534,
    bondingCurveProgress: 81,
    solInvested: 324.8,
    targetMarketCap: 230000
  },
  {
    id: '12',
    title: 'Web3 Waltz',
    artist: 'DecentralizedDancer',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    tokenPrice: 11.90,
    priceChange24h: 5.6,
    volume24h: 41000,
    marketCap: 119000,
    streams: 102000,
    holders: 287,
    bondingCurveProgress: 58,
    solInvested: 198.4,
    targetMarketCap: 160000
  },
  {
    id: '13',
    title: 'AI Anthem',
    artist: 'RobotRhythm',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    tokenPrice: 27.40,
    priceChange24h: 51.2,
    volume24h: 145000,
    marketCap: 274000,
    streams: 378000,
    holders: 723,
    bondingCurveProgress: 94,
    solInvested: 412.6,
    targetMarketCap: 300000
  },
  {
    id: '14',
    title: 'Solana Symphonies',
    artist: 'BlockchainBard',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    tokenPrice: 8.15,
    priceChange24h: -5.8,
    volume24h: 26000,
    marketCap: 81500,
    streams: 58000,
    holders: 173,
    bondingCurveProgress: 39,
    solInvested: 156.7,
    targetMarketCap: 110000
  },
  {
    id: '15',
    title: 'DeFi Dance',
    artist: 'LiquidityLord',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    tokenPrice: 35.80,
    priceChange24h: 78.9,
    volume24h: 220000,
    marketCap: 358000,
    streams: 495000,
    holders: 1034,
    bondingCurveProgress: 98,
    solInvested: 523.1,
    targetMarketCap: 400000
  },
  {
    id: '16',
    title: 'Pixel Punk',
    artist: '8BitBeats',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tokenPrice: 13.25,
    priceChange24h: 12.4,
    volume24h: 54000,
    marketCap: 132500,
    streams: 134000,
    holders: 356,
    bondingCurveProgress: 67,
    solInvested: 267.9,
    targetMarketCap: 180000
  },
  {
    id: '17',
    title: 'Crypto Classical',
    artist: 'DigitalOrchestra',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    tokenPrice: 7.90,
    priceChange24h: -9.7,
    volume24h: 23000,
    marketCap: 79000,
    streams: 52000,
    holders: 145,
    bondingCurveProgress: 31,
    solInvested: 123.8,
    targetMarketCap: 95000
  },
  {
    id: '18',
    title: 'HODL Harmonics',
    artist: 'DiamondHands',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    tokenPrice: 21.65,
    priceChange24h: 38.1,
    volume24h: 89000,
    marketCap: 216500,
    streams: 276000,
    holders: 587,
    bondingCurveProgress: 86,
    solInvested: 356.4,
    targetMarketCap: 240000
  },
  {
    id: '19',
    title: 'Moon Mission Music',
    artist: 'RocketRhymes',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    tokenPrice: 16.50,
    priceChange24h: 24.6,
    volume24h: 71000,
    marketCap: 165000,
    streams: 198000,
    holders: 467,
    bondingCurveProgress: 76,
    solInvested: 298.7,
    targetMarketCap: 200000
  },
  {
    id: '20',
    title: 'Staking Serenade',
    artist: 'ValidatorVibes',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    tokenPrice: 10.30,
    priceChange24h: 7.3,
    volume24h: 37000,
    marketCap: 103000,
    streams: 89000,
    holders: 234,
    bondingCurveProgress: 52,
    solInvested: 178.9,
    targetMarketCap: 140000
  }
];

export default function TradingPage() {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<'price' | 'change' | 'volume' | 'marketCap'>('volume');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterBy, setFilterBy] = useState<'all' | 'gainers' | 'losers'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [playingMusic, setPlayingMusic] = useState<string | null>(null);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const handleSort = (column: 'price' | 'change' | 'volume' | 'marketCap') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const filteredAndSortedData = tradingData
    .filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.artist.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (filterBy === 'gainers') return matchesSearch && item.priceChange24h > 0;
      if (filterBy === 'losers') return matchesSearch && item.priceChange24h < 0;
      return matchesSearch;
    })
    .sort((a, b) => {
      let aValue: number, bValue: number;
      
      switch (sortBy) {
        case 'price':
          aValue = a.tokenPrice;
          bValue = b.tokenPrice;
          break;
        case 'change':
          aValue = a.priceChange24h;
          bValue = b.priceChange24h;
          break;
        case 'volume':
          aValue = a.volume24h;
          bValue = b.volume24h;
          break;
        case 'marketCap':
          aValue = a.marketCap;
          bValue = b.marketCap;
          break;
        default:
          return 0;
      }
      
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

  const handleTradeClick = (song: TradingData) => {
    navigate(`/coin/${song.id}`);
  };

  const handleProfileClick = (song: TradingData, e: React.MouseEvent) => {
    e.stopPropagation();
    // Toggle music play for the clicked artist
    if (playingMusic === song.id) {
      setPlayingMusic(null);
      console.log(`🎵 Stopped playing: ${song.title} by ${song.artist}`);
    } else {
      setPlayingMusic(song.id);
      console.log(`🎵 Now playing: ${song.title} by ${song.artist}`);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-1 text-gray-900">Music Token Trading</h1>
          <p className="text-gray-500 text-sm">Trade music tokens, track performance, and invest in artists</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs font-medium">Total Volume (24h)</p>
                <p className="text-lg font-semibold text-gray-900">$2.4M</p>
              </div>
              <ChartBarIcon className="h-5 w-5 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs font-medium">Active Tokens</p>
                <p className="text-lg font-semibold text-gray-900">1,247</p>
              </div>
              <FireIcon className="h-5 w-5 text-orange-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs font-medium">Top Gainer</p>
                <p className="text-lg font-semibold text-green-600">+45.2%</p>
              </div>
              <ArrowUpIcon className="h-5 w-5 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs font-medium">Market Cap</p>
                <p className="text-lg font-semibold text-gray-900">$45.2M</p>
              </div>
              <TrophyIcon className="h-5 w-5 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search songs or artists..."
                className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <FunnelIcon className="h-4 w-4 text-gray-400" />
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value as 'all' | 'gainers' | 'losers')}
                  className="bg-white border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  <option value="all">All Tokens</option>
                  <option value="gainers">Top Gainers</option>
                  <option value="losers">Top Losers</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Trading Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Song
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                    onClick={() => handleSort('price')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Price</span>
                      {sortBy === 'price' && (
                        sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                      )}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                    onClick={() => handleSort('change')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>24h Change</span>
                      {sortBy === 'change' && (
                        sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                      )}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                    onClick={() => handleSort('volume')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>24h Volume</span>
                      {sortBy === 'volume' && (
                        sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                      )}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                    onClick={() => handleSort('marketCap')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Market Cap</span>
                      {sortBy === 'marketCap' && (
                        sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                      )}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Bonding Curve
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Streams
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Holders
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Trade
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 z-10 relative">
                {filteredAndSortedData.map((song) => (
                  <tr key={song.id} className="hover:bg-blue-50/50 hover:shadow-sm transition-all duration-200 cursor-pointer">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="relative">
                          <img
                            className="h-12 w-12 rounded-lg object-cover"
                            src={song.coverUrl}
                            alt={song.title}
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <button
                              onClick={(e) => handleProfileClick(song, e)}
                              className="bg-blue-600 hover:bg-blue-700 rounded-full p-1.5"
                            >
                              {playingMusic === song.id ? (
                                <PauseIcon className="h-3 w-3 text-white" />
                              ) : (
                                <PlayIcon className="h-3 w-3 text-white ml-0.5" />
                              )}
                            </button>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 flex items-center">
                            {song.title}
                            {playingMusic === song.id && (
                              <span className="ml-2 text-xs text-blue-600 animate-pulse">♪ Playing</span>
                            )}
                          </div>
                          <button
                            onClick={(e) => handleProfileClick(song, e)}
                            className="text-sm text-gray-500 hover:text-blue-600 transition-colors cursor-pointer"
                          >
                            {song.artist}
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <AnimatedNumber
                        value={song.tokenPrice}
                        prefix="$"
                        decimals={2}
                        className="text-sm text-gray-900 font-medium"
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className={`flex items-center text-sm font-medium ${
                        song.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {song.priceChange24h >= 0 ? (
                          <ArrowUpIcon className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownIcon className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(song.priceChange24h).toFixed(1)}%
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      ${formatNumber(song.volume24h)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      ${formatNumber(song.marketCap)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="w-32">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>{song.bondingCurveProgress}%</span>
                          <span>{song.solInvested} SOL</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${song.bondingCurveProgress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Target: ${formatNumber(song.targetMarketCap)}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                      {formatNumber(song.streams)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                      {song.holders}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleTradeClick(song)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition-colors text-sm"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}