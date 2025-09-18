import React, { useState } from 'react';
import {
  CalendarIcon,
  WalletIcon,
  MusicalNoteIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
  PauseIcon,
  PhotoIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import NFTCard from '../components/UI/NFTCard';

interface UserData {
  username: string;
  profileImage: string;
  walletAddress: string;
  joinDate: string;
  totalPortfolioValue: number;
  totalEarnings: number;
  songsReleased: ReleasedSong[];
}

interface TokenHolding {
  songId: string;
  songTitle: string;
  artist: string;
  coverUrl: string;
  tokensOwned: number;
  currentPrice: number;
  purchasePrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercent: number;
  change24h: number;
}

interface NFTData {
  id: string;
  name: string;
  collection: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  floorPrice: number;
  lastSale: number;
  artist: string;
}

interface ReleasedSong {
  id: string;
  title: string;
  coverUrl: string;
  releaseDate: string;
  streams: number;
  earnings: number;
  tokensOwned: number;
  tokenPrice: number;
  totalSupply: number;
  genre: string;
  status: 'Active' | 'Draft' | 'Scheduled';
}

// Enhanced mock data
const userData: UserData = {
  username: 'CryptoMusicLover',
  profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
  walletAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  joinDate: '2023-08-15',
  totalPortfolioValue: 24650.50,
  totalEarnings: 8420.75,
  songsReleased: [
    {
      id: '1',
      title: 'Digital Sunrise',
      coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      releaseDate: '2024-01-20',
      streams: 125000,
      earnings: 3850.25,
      tokensOwned: 8500,
      tokenPrice: 12.45,
      totalSupply: 10000,
      genre: 'Electronic',
      status: 'Active'
    },
    {
      id: '2',
      title: 'Neon Dreams',
      coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
      releaseDate: '2024-02-15',
      streams: 89000,
      earnings: 2450.50,
      tokensOwned: 7200,
      tokenPrice: 8.90,
      totalSupply: 8000,
      genre: 'Synthwave',
      status: 'Active'
    },
    {
      id: '3',
      title: 'Cosmic Voyage',
      coverUrl: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&h=400&fit=crop',
      releaseDate: '2024-03-10',
      streams: 0,
      earnings: 0,
      tokensOwned: 5000,
      tokenPrice: 0,
      totalSupply: 5000,
      genre: 'Ambient',
      status: 'Draft'
    }
  ]
};

const tokenHoldings: TokenHolding[] = [
  {
    songId: '101',
    songTitle: 'Digital Dreams',
    artist: 'CryptoBeats',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    tokensOwned: 250,
    currentPrice: 15.80,
    purchasePrice: 12.20,
    totalValue: 3950.00,
    profitLoss: 900.00,
    profitLossPercent: 29.5,
    change24h: 8.2
  },
  {
    songId: '102',
    songTitle: 'NFT Nights',
    artist: 'TokenMaster',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    tokensOwned: 180,
    currentPrice: 22.40,
    purchasePrice: 18.50,
    totalValue: 4032.00,
    profitLoss: 702.00,
    profitLossPercent: 21.1,
    change24h: 12.5
  },
  {
    songId: '103',
    songTitle: 'Blockchain Boogie',
    artist: 'DecentralizeThis',
    coverUrl: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&h=400&fit=crop',
    tokensOwned: 420,
    currentPrice: 9.20,
    purchasePrice: 11.80,
    totalValue: 3864.00,
    profitLoss: -1092.00,
    profitLossPercent: -22.0,
    change24h: -5.8
  }
];

const ownedNFTs: NFTData[] = [
  {
    id: 'nft1',
    name: 'Sonic Genesis #142',
    collection: 'Sonic Genesis',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
    rarity: 'Legendary',
    floorPrice: 45.2,
    lastSale: 52.8,
    artist: 'AudioVisual'
  },
  {
    id: 'nft2',
    name: 'Beat Makers #089',
    collection: 'Beat Makers',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    rarity: 'Epic',
    floorPrice: 12.5,
    lastSale: 15.2,
    artist: 'RhythmLab'
  },
  {
    id: 'nft3',
    name: 'Wave Form #324',
    collection: 'Wave Forms',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    rarity: 'Rare',
    floorPrice: 8.9,
    lastSale: 9.4,
    artist: 'FrequencyArt'
  },
  {
    id: 'nft4',
    name: 'Music Box #156',
    collection: 'Music Boxes',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    rarity: 'Common',
    floorPrice: 2.3,
    lastSale: 2.7,
    artist: 'MelodyMaker'
  },
  {
    id: 'nft5',
    name: 'Vinyl Records #067',
    collection: 'Digital Vinyl',
    image: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&h=400&fit=crop',
    rarity: 'Epic',
    floorPrice: 18.7,
    lastSale: 21.3,
    artist: 'RetroBeats'
  },
  {
    id: 'nft6',
    name: 'Sound Portal #203',
    collection: 'Sound Portals',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    rarity: 'Legendary',
    floorPrice: 78.5,
    lastSale: 85.2,
    artist: 'PortalSounds'
  }
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function EnhancedUserProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [playingSong, setPlayingSong] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [likedNFTs, setLikedNFTs] = useState<Set<string>>(new Set());
  const [newProfileImage, setNewProfileImage] = useState<string | null>(null);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const handlePlay = (songId: string) => {
    setPlayingSong(playingSong === songId ? null : songId);
  };

  const handleNFTLike = (nftId: string) => {
    const newLikedNFTs = new Set(likedNFTs);
    if (newLikedNFTs.has(nftId)) {
      newLikedNFTs.delete(nftId);
    } else {
      newLikedNFTs.add(nftId);
    }
    setLikedNFTs(newLikedNFTs);
  };

  const handleNFTShare = (nft: NFTData) => {
    navigator.clipboard.writeText(`Check out my ${nft.name} NFT on Soundao!`);
  };

  const handleProfileImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setNewProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = ['Token Portfolio', 'NFT Collection', 'My Releases'];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Profile Header */}
        <div className="bg-white rounded-xl p-8 mb-8 border border-gray-200 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
            {/* Profile Image and Upload */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              <div className="relative">
                <img
                  src={newProfileImage || userData.profileImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-600"
                />
                {isEditing && (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageUpload}
                      className="hidden"
                      id="profile-image-upload"
                    />
                    <label
                      htmlFor="profile-image-upload"
                      className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 rounded-full p-2 cursor-pointer transition-colors"
                    >
                      <PhotoIcon className="h-4 w-4" />
                    </label>
                  </>
                )}
              </div>
              
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2 text-gray-900">{userData.username}</h1>
                <div className="space-y-2 text-gray-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="h-4 w-4" />
                    <span>Joined {new Date(userData.joinDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <WalletIcon className="h-4 w-4" />
                    <span className="font-mono text-xs">{userData.walletAddress}</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(userData.walletAddress)}
                      className="text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Stats Grid */}
            <div className="flex-1 mt-6 md:mt-0">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <WalletIcon className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-600 text-sm">Portfolio Value</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${formatNumber(userData.totalPortfolioValue)}</p>
                  <p className="text-green-600 text-sm">+12.5% this month</p>
                </div>
                
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <ChartBarIcon className="h-5 w-5 text-green-600" />
                    <span className="text-gray-600 text-sm">Total Earnings</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">${formatNumber(userData.totalEarnings)}</p>
                  <p className="text-gray-600 text-sm">All-time</p>
                </div>
                
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <MusicalNoteIcon className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-600 text-sm">Tokens Owned</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{formatNumber(tokenHoldings.reduce((acc, token) => acc + token.tokensOwned, 0))}</p>
                  <p className="text-gray-600 text-sm">Across {tokenHoldings.length} songs</p>
                </div>
                
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                    <EyeIcon className="h-5 w-5 text-orange-600" />
                    <span className="text-gray-600 text-sm">NFTs Owned</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{ownedNFTs.length}</p>
                  <p className="text-gray-600 text-sm">Floor: ◎{ownedNFTs.reduce((acc, nft) => acc + nft.floorPrice, 0).toFixed(1)}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 mt-6 md:mt-0">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isEditing
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-blue-600 hover:bg-blue-700'
                } text-white`}
              >
                {isEditing ? 'Save Profile' : 'Edit Profile'}
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
                <CogIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Tabs */}
        <div className="w-full">
          <div className="border-b border-gray-200 mb-8">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab, index) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(index)}
                  className={classNames(
                    selectedTab === index
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300',
                    'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2'
                  )}
                >
                  {index === 0 && <WalletIcon className="h-4 w-4" />}
                  {index === 1 && <EyeIcon className="h-4 w-4" />}
                  {index === 2 && <MusicalNoteIcon className="h-4 w-4" />}
                  <span>{tab}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div>
            {/* Token Portfolio Tab */}
            {selectedTab === 0 && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden z-10 relative">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900">Token Portfolio</h3>
                  <p className="text-gray-600 text-sm mt-1">Your music token investments and performance</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Song</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Tokens Owned</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Current Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">24h Change</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Total Value</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">P&L</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {tokenHoldings.map((token) => (
                        <tr key={token.songId} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img className="h-12 w-12 rounded-lg object-cover" src={token.coverUrl} alt={token.songTitle} />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{token.songTitle}</div>
                                <div className="text-sm text-gray-600">{token.artist}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {formatNumber(token.tokensOwned)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ${token.currentPrice.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`flex items-center text-sm font-medium ${
                              token.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {token.change24h >= 0 ? (
                                <ArrowUpIcon className="h-3 w-3 mr-1" />
                              ) : (
                                <ArrowDownIcon className="h-3 w-3 mr-1" />
                              )}
                              {Math.abs(token.change24h).toFixed(1)}%
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            ${token.totalValue.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`text-sm font-medium ${token.profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              ${Math.abs(token.profitLoss).toFixed(2)} ({token.profitLossPercent >= 0 ? '+' : ''}{token.profitLossPercent.toFixed(1)}%)
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* NFT Collection Tab */}
            {selectedTab === 1 && (
              <div>
                <div className="mb-6 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">NFT Collection</h3>
                    <p className="text-gray-600 text-sm">Your unique music NFTs and collectibles</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total Floor Value</p>
                    <p className="text-xl font-bold text-gray-900">◎{ownedNFTs.reduce((acc, nft) => acc + nft.floorPrice, 0).toFixed(1)}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ownedNFTs.map((nft) => (
                    <NFTCard
                      key={nft.id}
                      nft={nft}
                      isLiked={likedNFTs.has(nft.id)}
                      onLike={() => handleNFTLike(nft.id)}
                      onShare={() => handleNFTShare(nft)}
                      onClick={() => console.log('View NFT:', nft.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* My Releases Tab */}
            {selectedTab === 2 && (
              <div>
                <div className="mb-6 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">My Releases</h3>
                    <p className="text-gray-600 text-sm">Songs you've released and their performance</p>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Release New Song
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {userData.songsReleased.map((song) => (
                    <div key={song.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                      <div className="flex">
                        <div className="relative flex-shrink-0">
                          <img src={song.coverUrl} alt={song.title} className="w-32 h-32 object-cover" />
                          <button
                            onClick={() => handlePlay(song.id)}
                            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition-opacity"
                          >
                            {playingSong === song.id ? (
                              <PauseIcon className="h-8 w-8 text-white" />
                            ) : (
                              <PlayIcon className="h-8 w-8 text-white" />
                            )}
                          </button>
                          <div className="absolute top-2 left-2">
                            <span className={`text-xs px-2 py-1 rounded ${getStatusColor(song.status)}`}>
                              {song.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="text-gray-900 font-semibold text-lg">{song.title}</h4>
                              <p className="text-gray-600 text-sm">{song.genre} • Released {new Date(song.releaseDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 mt-3">
                            <div>
                              <p className="text-gray-600 text-xs">Streams</p>
                              <p className="text-gray-900 font-medium">{formatNumber(song.streams)}</p>
                            </div>
                            <div>
                              <p className="text-gray-600 text-xs">Earnings</p>
                              <p className="text-green-600 font-medium">${song.earnings.toFixed(2)}</p>
                            </div>
                            <div>
                              <p className="text-gray-600 text-xs">Token Price</p>
                              <p className="text-blue-600 font-medium">
                                {song.tokenPrice > 0 ? `$${song.tokenPrice.toFixed(2)}` : 'Not Listed'}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600 text-xs">Supply</p>
                              <p className="text-gray-900 font-medium">{formatNumber(song.tokensOwned)}/{formatNumber(song.totalSupply)}</p>
                            </div>
                          </div>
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