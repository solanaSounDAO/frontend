import React, { useState } from 'react';
import {
  UserIcon,
  CalendarIcon,
  WalletIcon,
  MusicalNoteIcon,
  ChartBarIcon,
  CogIcon,
  PencilIcon,
  PlayIcon,
  PauseIcon
} from '@heroicons/react/24/outline';

interface UserData {
  username: string;
  profileImage: string;
  tokensOwned: number;
  nftsOwned: number;
  joinDate: string;
  songsReleased: Song[];
  walletAddress: string;
  totalPortfolioValue: number;
  totalEarnings: number;
}

interface Song {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  releaseDate: string;
  streams: number;
  earnings: number;
  tokensOwned: number;
  tokenPrice: number;
}

interface PortfolioItem {
  songId: string;
  title: string;
  artist: string;
  coverUrl: string;
  tokensOwned: number;
  currentPrice: number;
  purchasePrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercent: number;
}

// Mock user data
const userData: UserData = {
  username: 'CryptoMusicLover',
  profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
  tokensOwned: 1247,
  nftsOwned: 23,
  joinDate: '2023-08-15',
  songsReleased: [
    {
      id: '1',
      title: 'Digital Sunrise',
      artist: 'CryptoMusicLover',
      coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      releaseDate: '2024-01-20',
      streams: 45000,
      earnings: 2850,
      tokensOwned: 8500,
      tokenPrice: 8.50
    }
  ],
  walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
  totalPortfolioValue: 15650,
  totalEarnings: 3420
};

const portfolioData: PortfolioItem[] = [
  {
    songId: '2',
    title: 'Digital Dreams',
    artist: 'CryptoBeats',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    tokensOwned: 150,
    currentPrice: 12.50,
    purchasePrice: 10.80,
    totalValue: 1875,
    profitLoss: 255,
    profitLossPercent: 15.7
  },
  {
    songId: '3',
    title: 'NFT Nights',
    artist: 'TokenMaster',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tokensOwned: 200,
    currentPrice: 18.90,
    purchasePrice: 15.20,
    totalValue: 3780,
    profitLoss: 740,
    profitLossPercent: 24.3
  },
  {
    songId: '4',
    title: 'Blockchain Boogie',
    artist: 'DecentralizeThis',
    coverUrl: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&h=400&fit=crop',
    tokensOwned: 300,
    currentPrice: 8.75,
    purchasePrice: 9.20,
    totalValue: 2625,
    profitLoss: -135,
    profitLossPercent: -4.9
  }
];

const activityData = [
  { type: 'buy', song: 'Solar Punk', artist: 'EcoBeats', amount: 50, price: 24.50, date: '2024-01-15', time: '14:30' },
  { type: 'sell', song: 'Quantum Jazz', artist: 'FutureSound', amount: 25, price: 16.80, date: '2024-01-14', time: '09:15' },
  { type: 'buy', song: 'Meta Melody', artist: 'VirtualVibes', amount: 100, price: 11.25, date: '2024-01-13', time: '16:45' },
  { type: 'sell', song: 'Digital Dreams', artist: 'CryptoBeats', amount: 75, price: 12.50, date: '2024-01-12', time: '11:20' }
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function UserProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [playingSong, setPlayingSong] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState(0);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const handlePlay = (songId: string) => {
    setPlayingSong(playingSong === songId ? null : songId);
  };

  const tabs = ['Portfolio', 'My Songs', 'Activity'];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gray-900 rounded-xl p-8 mb-8 border border-gray-800">
          <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
            {/* Profile Image and Basic Info */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              <div className="relative">
                <img
                  src={userData.profileImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-purple-600"
                />
                {isEditing && (
                  <button className="absolute bottom-0 right-0 bg-purple-600 hover:bg-purple-700 rounded-full p-2">
                    <PencilIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
              
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{userData.username}</h1>
                <div className="flex items-center text-gray-400 text-sm space-x-4">
                  <div className="flex items-center space-x-1">
                    <CalendarIcon className="h-4 w-4" />
                    <span>Joined {new Date(userData.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 mt-6 md:mt-0">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <WalletIcon className="h-5 w-5 text-purple-500" />
                    <span className="text-gray-400 text-sm">Portfolio Value</span>
                  </div>
                  <p className="text-2xl font-bold">${formatNumber(userData.totalPortfolioValue)}</p>
                </div>
                
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <ChartBarIcon className="h-5 w-5 text-green-500" />
                    <span className="text-gray-400 text-sm">Total Earnings</span>
                  </div>
                  <p className="text-2xl font-bold text-green-500">${formatNumber(userData.totalEarnings)}</p>
                </div>
                
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <MusicalNoteIcon className="h-5 w-5 text-blue-500" />
                    <span className="text-gray-400 text-sm">Tokens Owned</span>
                  </div>
                  <p className="text-2xl font-bold">{formatNumber(userData.tokensOwned)}</p>
                </div>
                
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <UserIcon className="h-5 w-5 text-orange-500" />
                    <span className="text-gray-400 text-sm">NFTs Owned</span>
                  </div>
                  <p className="text-2xl font-bold">{userData.nftsOwned}</p>
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <div className="flex space-x-3 mt-6 md:mt-0">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isEditing 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-purple-600 hover:bg-purple-700'
                } text-white`}
              >
                {isEditing ? 'Save' : 'Edit Profile'}
              </button>
              <button className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors">
                <CogIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Wallet Address */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
                <p className="text-white font-mono text-sm">{userData.walletAddress}</p>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(userData.walletAddress)}
                className="text-gray-400 hover:text-white text-sm"
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="w-full">
          <div className="border-b border-gray-800 mb-8">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab, index) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(index)}
                  className={classNames(
                    selectedTab === index
                      ? 'border-purple-500 text-purple-500'
                      : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300',
                    'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm'
                  )}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div>
            {/* Portfolio Tab */}
            {selectedTab === 0 && (
              <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <div className="p-6 border-b border-gray-800">
                  <h3 className="text-xl font-bold">My Portfolio</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-800">
                    <thead className="bg-gray-800">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Song</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Tokens</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Current Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Total Value</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">P&L</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {portfolioData.map((item) => (
                        <tr key={item.songId} className="hover:bg-gray-800 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img className="h-10 w-10 rounded-lg object-cover" src={item.coverUrl} alt={item.title} />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-white">{item.title}</div>
                                <div className="text-sm text-gray-400">{item.artist}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                            {item.tokensOwned}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                            ${item.currentPrice.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                            ${item.totalValue.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`text-sm font-medium ${item.profitLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                              ${Math.abs(item.profitLoss).toFixed(2)} ({item.profitLossPercent >= 0 ? '+' : ''}{item.profitLossPercent.toFixed(1)}%)
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* My Songs Tab */}
            {selectedTab === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userData.songsReleased.map((song) => (
                  <div key={song.id} className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
                    <div className="relative">
                      <img src={song.coverUrl} alt={song.title} className="w-full h-48 object-cover" />
                      <button
                        onClick={() => handlePlay(song.id)}
                        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition-opacity"
                      >
                        {playingSong === song.id ? (
                          <PauseIcon className="h-12 w-12 text-white" />
                        ) : (
                          <PlayIcon className="h-12 w-12 text-white" />
                        )}
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="text-white font-semibold mb-1">{song.title}</h3>
                      <p className="text-gray-400 text-sm mb-3">Released {new Date(song.releaseDate).toLocaleDateString()}</p>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <p className="text-gray-500">Streams</p>
                          <p className="text-white font-medium">{formatNumber(song.streams)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Earnings</p>
                          <p className="text-green-500 font-medium">${song.earnings.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Tokens Owned</p>
                          <p className="text-white font-medium">{formatNumber(song.tokensOwned)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Token Price</p>
                          <p className="text-purple-400 font-medium">${song.tokenPrice.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Activity Tab */}
            {selectedTab === 2 && (
              <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <div className="p-6 border-b border-gray-800">
                  <h3 className="text-xl font-bold">Recent Activity</h3>
                </div>
                <div className="divide-y divide-gray-800">
                  {activityData.map((activity, index) => (
                    <div key={index} className="p-6 hover:bg-gray-800 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${activity.type === 'buy' ? 'bg-green-500' : 'bg-red-500'}`} />
                          <div>
                            <p className="text-white font-medium">
                              {activity.type === 'buy' ? 'Bought' : 'Sold'} {activity.amount} tokens of {activity.song}
                            </p>
                            <p className="text-gray-400 text-sm">by {activity.artist}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">${activity.price.toFixed(2)} per token</p>
                          <p className="text-gray-400 text-sm">{activity.date} at {activity.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}