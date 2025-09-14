import React, { useState } from 'react';
import { FireIcon, TrophyIcon, ClockIcon, ArrowUpIcon } from '@heroicons/react/24/outline';
import SongCard from '../components/UI/SongCard';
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
}

// Mock data
const featuredSongs: SongData[] = [
  {
    id: '1',
    title: 'Digital Dreams',
    artist: 'CryptoBeats',
    album: 'Web3 Vibes',
    genre: 'Electronic',
    releaseDate: '2024-01-15',
    audioUrl: '/audio/digital-dreams.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 125000,
    tokenPrice: 12.50,
    tradeVolume: 50000,
    priceChange24h: 15.2
  },
  {
    id: '2',
    title: 'Blockchain Boogie',
    artist: 'DecentralizeThis',
    album: 'DeFi Beats',
    genre: 'Hip Hop',
    releaseDate: '2024-01-10',
    audioUrl: '/audio/blockchain-boogie.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=400&h=400&fit=crop',
    streams: 89000,
    tokenPrice: 8.75,
    tradeVolume: 32000,
    priceChange24h: -3.1
  },
  // Add more mock data as needed
];

const trendingSongs: SongData[] = [
  {
    id: '3',
    title: 'NFT Nights',
    artist: 'TokenMaster',
    album: 'Mint Fresh',
    genre: 'Pop',
    releaseDate: '2024-01-12',
    audioUrl: '/audio/nft-nights.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    streams: 210000,
    tokenPrice: 18.90,
    tradeVolume: 75000,
    priceChange24h: 22.7
  },
  // Add more trending songs...
];

const topGainers = [
  { name: 'Solar Punk', artist: 'EcoBeats', price: '$24.50', change: '+45.2%' },
  { name: 'Quantum Jazz', artist: 'FutureSound', price: '$16.80', change: '+32.1%' },
  { name: 'Meta Melody', artist: 'VirtualVibes', price: '$11.25', change: '+28.9%' },
];

export default function MainPage() {
  const [selectedSong, setSelectedSong] = useState<SongData | null>(null);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set());
  const [isTradingModalOpen, setIsTradingModalOpen] = useState(false);

  const handlePlay = (songId: string) => {
    setIsPlaying(isPlaying === songId ? null : songId);
  };

  const handleLike = (songId: string) => {
    const newLikedSongs = new Set(likedSongs);
    if (newLikedSongs.has(songId)) {
      newLikedSongs.delete(songId);
    } else {
      newLikedSongs.add(songId);
    }
    setLikedSongs(newLikedSongs);
  };

  const handleShare = (song: SongData) => {
    navigator.clipboard.writeText(`Check out "${song.title}" by ${song.artist} on Soundao!`);
  };

  const handleSongClick = (song: SongData) => {
    setSelectedSong(song);
    setIsTradingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 rounded-xl p-8 mb-8">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Discover Music, Invest in Artists</h1>
          <p className="text-xl text-gray-200 mb-6">
            Trade music tokens, support your favorite artists, and earn from their success
          </p>
          <div className="flex space-x-4">
            <button className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Trading
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-900 transition-colors">
              Learn More
            </button>
          </div>
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-20 rounded-xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Featured Songs */}
          <section>
            <div className="flex items-center space-x-2 mb-6">
              <FireIcon className="h-6 w-6 text-orange-500" />
              <h2 className="text-2xl font-bold">Featured</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {featuredSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  isPlaying={isPlaying === song.id}
                  isLiked={likedSongs.has(song.id)}
                  onPlay={() => handlePlay(song.id)}
                  onLike={() => handleLike(song.id)}
                  onShare={() => handleShare(song)}
                  onClick={() => handleSongClick(song)}
                />
              ))}
            </div>
          </section>

          {/* Trending Now */}
          <section>
            <div className="flex items-center space-x-2 mb-6">
              <TrophyIcon className="h-6 w-6 text-yellow-500" />
              <h2 className="text-2xl font-bold">Trending Now</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {trendingSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  isPlaying={isPlaying === song.id}
                  isLiked={likedSongs.has(song.id)}
                  onPlay={() => handlePlay(song.id)}
                  onLike={() => handleLike(song.id)}
                  onShare={() => handleShare(song)}
                  onClick={() => handleSongClick(song)}
                />
              ))}
            </div>
          </section>

          {/* New Releases */}
          <section>
            <div className="flex items-center space-x-2 mb-6">
              <ClockIcon className="h-6 w-6 text-blue-500" />
              <h2 className="text-2xl font-bold">New Releases</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* You can add more songs here or reuse existing ones */}
              {featuredSongs.map((song) => (
                <SongCard
                  key={`new-${song.id}`}
                  song={song}
                  isPlaying={isPlaying === `new-${song.id}`}
                  isLiked={likedSongs.has(`new-${song.id}`)}
                  onPlay={() => handlePlay(`new-${song.id}`)}
                  onLike={() => handleLike(`new-${song.id}`)}
                  onShare={() => handleShare(song)}
                  onClick={() => handleSongClick(song)}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Gainers */}
          <div className="bg-gray-900 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <ArrowUpIcon className="h-5 w-5 text-green-500 mr-2" />
              Top Gainers (24h)
            </h3>
            <div className="space-y-3">
              {topGainers.map((song, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-800 rounded-lg transition-colors">
                  <div>
                    <p className="text-white font-medium text-sm">{song.name}</p>
                    <p className="text-gray-400 text-xs">{song.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white text-sm">{song.price}</p>
                    <p className="text-green-500 text-xs">{song.change}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Stats */}
          <div className="bg-gray-900 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Market Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Volume (24h)</span>
                <span className="text-white font-medium">$2.4M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Active Traders</span>
                <span className="text-white font-medium">12,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Songs</span>
                <span className="text-white font-medium">8,921</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Market Cap</span>
                <span className="text-white font-medium">$45.2M</span>
              </div>
            </div>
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