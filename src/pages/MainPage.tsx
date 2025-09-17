import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FireIcon, TrophyIcon, ClockIcon, ArrowUpIcon } from '@heroicons/react/24/outline';
import SongCard from '../components/UI/SongCard';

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

// Mock data - Featured songs (top performers)
const featuredSongs: SongData[] = [
  {
    id: '15',
    title: 'DeFi Dance',
    artist: 'LiquidityLord',
    album: 'Yield Farming',
    genre: 'Electronic',
    releaseDate: '2024-01-15',
    audioUrl: '/audio/defi-dance.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 495000,
    tokenPrice: 35.80,
    tradeVolume: 220000,
    priceChange24h: 78.9
  },
  {
    id: '7',
    title: 'Metaverse Melody',
    artist: 'VirtualVibes',
    album: 'Digital Realms',
    genre: 'Ambient',
    releaseDate: '2024-01-12',
    audioUrl: '/audio/metaverse-melody.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    streams: 420000,
    tokenPrice: 31.20,
    tradeVolume: 180000,
    priceChange24h: 67.8
  },
  {
    id: '13',
    title: 'AI Anthem',
    artist: 'RobotRhythm',
    album: 'Machine Learning',
    genre: 'Synthwave',
    releaseDate: '2024-01-10',
    audioUrl: '/audio/ai-anthem.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    streams: 378000,
    tokenPrice: 27.40,
    tradeVolume: 145000,
    priceChange24h: 51.2
  },
  {
    id: '4',
    title: 'Solar Punk',
    artist: 'EcoBeats',
    album: 'Green Energy',
    genre: 'Electronic',
    releaseDate: '2024-01-08',
    audioUrl: '/audio/solar-punk.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    streams: 350000,
    tokenPrice: 24.50,
    tradeVolume: 125000,
    priceChange24h: 45.2
  },
  {
    id: '10',
    title: 'Holographic Harmonies',
    artist: 'DigitalDreamer',
    album: 'Virtual Reality',
    genre: 'Ambient',
    releaseDate: '2024-01-05',
    audioUrl: '/audio/holographic-harmonies.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    streams: 298000,
    tokenPrice: 22.85,
    tradeVolume: 95000,
    priceChange24h: 42.3
  },
  {
    id: '18',
    title: 'HODL Harmonics',
    artist: 'DiamondHands',
    album: 'Diamond Collection',
    genre: 'Pop',
    releaseDate: '2024-01-03',
    audioUrl: '/audio/hodl-harmonics.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    streams: 276000,
    tokenPrice: 21.65,
    tradeVolume: 89000,
    priceChange24h: 38.1
  }
];

const trendingSongs: SongData[] = [
  {
    id: '11',
    title: 'Ethereum Electronica',
    artist: 'ChainMelody',
    album: 'Smart Contracts',
    genre: 'Electronic',
    releaseDate: '2024-01-14',
    audioUrl: '/audio/ethereum-electronica.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
    streams: 234000,
    tokenPrice: 19.60,
    tradeVolume: 78000,
    priceChange24h: 28.7
  },
  {
    id: '2',
    title: 'NFT Nights',
    artist: 'TokenMaster',
    album: 'Mint Fresh',
    genre: 'Pop',
    releaseDate: '2024-01-13',
    audioUrl: '/audio/nft-nights.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    streams: 210000,
    tokenPrice: 18.90,
    tradeVolume: 75000,
    priceChange24h: 22.7
  },
  {
    id: '19',
    title: 'Moon Mission Music',
    artist: 'RocketRhymes',
    album: 'To The Moon',
    genre: 'Hip Hop',
    releaseDate: '2024-01-11',
    audioUrl: '/audio/moon-mission-music.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    streams: 198000,
    tokenPrice: 16.50,
    tradeVolume: 71000,
    priceChange24h: 24.6
  },
  {
    id: '5',
    title: 'Quantum Jazz',
    artist: 'FutureSound',
    album: 'Quantum Mechanics',
    genre: 'Jazz',
    releaseDate: '2024-01-09',
    audioUrl: '/audio/quantum-jazz.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    streams: 187000,
    tokenPrice: 16.80,
    tradeVolume: 68000,
    priceChange24h: 32.1
  },
  {
    id: '8',
    title: 'Bass Drop Revolution',
    artist: 'DeepBeats',
    album: 'Bass Nation',
    genre: 'Dubstep',
    releaseDate: '2024-01-07',
    audioUrl: '/audio/bass-drop-revolution.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 156000,
    tokenPrice: 14.75,
    tradeVolume: 62000,
    priceChange24h: 18.9
  },
  {
    id: '16',
    title: 'Pixel Punk',
    artist: '8BitBeats',
    album: 'Retro Gaming',
    genre: 'Chiptune',
    releaseDate: '2024-01-06',
    audioUrl: '/audio/pixel-punk.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    streams: 134000,
    tokenPrice: 13.25,
    tradeVolume: 54000,
    priceChange24h: 12.4
  }
];

const newReleases: SongData[] = [
  {
    id: '1',
    title: 'Digital Dreams',
    artist: 'CryptoBeats',
    album: 'Web3 Vibes',
    genre: 'Electronic',
    releaseDate: '2024-01-16',
    audioUrl: '/audio/digital-dreams.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 125000,
    tokenPrice: 12.50,
    tradeVolume: 50000,
    priceChange24h: 15.2
  },
  {
    id: '12',
    title: 'Web3 Waltz',
    artist: 'DecentralizedDancer',
    album: 'Decentralized Dreams',
    genre: 'Classical',
    releaseDate: '2024-01-15',
    audioUrl: '/audio/web3-waltz.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
    streams: 102000,
    tokenPrice: 11.90,
    tradeVolume: 41000,
    priceChange24h: 5.6
  },
  {
    id: '20',
    title: 'Staking Serenade',
    artist: 'ValidatorVibes',
    album: 'Proof of Stake',
    genre: 'Acoustic',
    releaseDate: '2024-01-14',
    audioUrl: '/audio/staking-serenade.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    streams: 89000,
    tokenPrice: 10.30,
    tradeVolume: 37000,
    priceChange24h: 7.3
  },
  {
    id: '3',
    title: 'Blockchain Boogie',
    artist: 'DecentralizeThis',
    album: 'DeFi Beats',
    genre: 'Hip Hop',
    releaseDate: '2024-01-13',
    audioUrl: '/audio/blockchain-boogie.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    streams: 89000,
    tokenPrice: 8.75,
    tradeVolume: 32000,
    priceChange24h: -3.1
  },
  {
    id: '6',
    title: 'Neon Rhapsody',
    artist: 'SynthWave',
    album: 'Neon Nights',
    genre: 'Synthwave',
    releaseDate: '2024-01-12',
    audioUrl: '/audio/neon-rhapsody.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    streams: 67000,
    tokenPrice: 9.45,
    tradeVolume: 28000,
    priceChange24h: -8.2
  },
  {
    id: '14',
    title: 'Solana Symphonies',
    artist: 'BlockchainBard',
    album: 'Blockchain Classics',
    genre: 'Orchestral',
    releaseDate: '2024-01-11',
    audioUrl: '/audio/solana-symphonies.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    streams: 58000,
    tokenPrice: 8.15,
    tradeVolume: 26000,
    priceChange24h: -5.8
  }
];

const topGainers = [
  { name: 'DeFi Dance', artist: 'LiquidityLord', price: '$35.80', change: '+78.9%' },
  { name: 'Metaverse Melody', artist: 'VirtualVibes', price: '$31.20', change: '+67.8%' },
  { name: 'AI Anthem', artist: 'RobotRhythm', price: '$27.40', change: '+51.2%' },
  { name: 'Solar Punk', artist: 'EcoBeats', price: '$24.50', change: '+45.2%' },
  { name: 'Holographic Harmonies', artist: 'DigitalDreamer', price: '$22.85', change: '+42.3%' },
];

export default function MainPage() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set());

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
    navigate(`/coin/${song.id}`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-50 to-indigo-100 rounded-xl p-8 mb-8 border border-gray-200">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">Discover Music, Invest in Artists</h1>
          <p className="text-xl text-gray-600 mb-6">
            Trade music tokens, support your favorite artists, and earn from their success
          </p>
          <div className="flex space-x-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors">
              Start Trading
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-semibold hover:bg-gray-50 transition-colors">
              Learn More
            </button>
          </div>
        </div>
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
              {newReleases.map((song) => (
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
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Gainers */}
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900">
              <ArrowUpIcon className="h-5 w-5 text-green-500 mr-2" />
              Top Gainers (24h)
            </h3>
            <div className="space-y-3">
              {topGainers.map((song, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div>
                    <p className="text-gray-900 font-medium text-sm">{song.name}</p>
                    <p className="text-gray-500 text-xs">{song.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900 text-sm font-medium">{song.price}</p>
                    <p className="text-green-600 text-xs">{song.change}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Stats */}
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Market Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Total Volume (24h)</span>
                <span className="text-gray-900 font-medium">$2.4M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Active Traders</span>
                <span className="text-gray-900 font-medium">12,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Songs</span>
                <span className="text-gray-900 font-medium">8,921</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Market Cap</span>
                <span className="text-gray-900 font-medium">$45.2M</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}