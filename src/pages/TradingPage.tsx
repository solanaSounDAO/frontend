import React, { useState } from 'react';
import {
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  FireIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';
import TradingModal from '../components/UI/TradingModal';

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
    holders: 342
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
    holders: 567
  },
  {
    id: '3',
    title: 'Blockchain Boogie',
    artist: 'DecentralizeThis',
    coverUrl: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&h=400&fit=crop',
    tokenPrice: 8.75,
    priceChange24h: -3.1,
    volume24h: 32000,
    marketCap: 87500,
    streams: 89000,
    holders: 234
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
    holders: 789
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
    holders: 445
  }
];

export default function TradingPage() {
  const [selectedSong, setSelectedSong] = useState<TradingData | null>(null);
  const [isTradingModalOpen, setIsTradingModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'price' | 'change' | 'volume' | 'marketCap'>('volume');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterBy, setFilterBy] = useState<'all' | 'gainers' | 'losers'>('all');
  const [searchQuery, setSearchQuery] = useState('');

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
    setSelectedSong(song);
    setIsTradingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Music Token Trading</h1>
          <p className="text-gray-400">Trade music tokens, track performance, and invest in artists</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Volume (24h)</p>
                <p className="text-2xl font-bold">$2.4M</p>
              </div>
              <ChartBarIcon className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Tokens</p>
                <p className="text-2xl font-bold">1,247</p>
              </div>
              <FireIcon className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Top Gainer</p>
                <p className="text-2xl font-bold text-green-500">+45.2%</p>
              </div>
              <ArrowUpIcon className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Market Cap</p>
                <p className="text-2xl font-bold">$45.2M</p>
              </div>
              <TrophyIcon className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-gray-900 rounded-lg p-6 mb-8 border border-gray-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search songs or artists..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <FunnelIcon className="h-5 w-5 text-gray-400" />
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value as 'all' | 'gainers' | 'losers')}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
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
        <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Song
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer hover:text-white"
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
                    className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer hover:text-white"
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
                    className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer hover:text-white"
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
                    className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer hover:text-white"
                    onClick={() => handleSort('marketCap')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Market Cap</span>
                      {sortBy === 'marketCap' && (
                        sortOrder === 'asc' ? <ArrowUpIcon className="h-3 w-3" /> : <ArrowDownIcon className="h-3 w-3" />
                      )}
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Streams
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Holders
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Trade
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-900 divide-y divide-gray-800">
                {filteredAndSortedData.map((song) => (
                  <tr key={song.id} className="hover:bg-gray-800 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          className="h-12 w-12 rounded-lg object-cover"
                          src={song.coverUrl}
                          alt={song.title}
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-white">{song.title}</div>
                          <div className="text-sm text-gray-400">{song.artist}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-white font-medium">${song.tokenPrice.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center text-sm font-medium ${
                        song.priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {song.priceChange24h >= 0 ? (
                          <ArrowUpIcon className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownIcon className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(song.priceChange24h).toFixed(1)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      ${formatNumber(song.volume24h)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                      ${formatNumber(song.marketCap)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                      {formatNumber(song.streams)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                      {song.holders}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleTradeClick(song)}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        Trade
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Trading Modal */}
      {selectedSong && (
        <TradingModal
          isOpen={isTradingModalOpen}
          onClose={() => {
            setIsTradingModalOpen(false);
            setSelectedSong(null);
          }}
          song={selectedSong}
          userBalance={1000}
          userTokens={25}
        />
      )}
    </div>
  );
}