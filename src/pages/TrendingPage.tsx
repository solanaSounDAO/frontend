import React, { useState } from 'react';
import { FireIcon, ArrowTrendingUpIcon, ClockIcon } from '@heroicons/react/24/outline';
import { FireIcon as FireSolidIcon } from '@heroicons/react/24/solid';
import SongCard from '../components/UI/SongCard';

interface Song {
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
  trendingScore: number;
  hoursAgo: number;
}

const trendingSongs: Song[] = [
  {
    id: 'trending-1',
    title: 'Viral Synth',
    artist: 'TrendMaster',
    album: 'Going Viral',
    genre: 'Electronic',
    releaseDate: '2024-03-16',
    audioUrl: '/audio/viral-synth.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
    streams: 1847392,
    tokenPrice: 52.34,
    tradeVolume: 1247589,
    priceChange24h: 34.7,
    trendingScore: 95.2,
    hoursAgo: 2
  },
  {
    id: 'trending-2',
    title: 'Midnight Rush',
    artist: 'NightVibes',
    album: 'After Dark',
    genre: 'House',
    releaseDate: '2024-03-16',
    audioUrl: '/audio/midnight-rush.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 1654821,
    tokenPrice: 41.67,
    tradeVolume: 987456,
    priceChange24h: 28.3,
    trendingScore: 89.7,
    hoursAgo: 4
  },
  {
    id: 'trending-3',
    title: 'Rising Phoenix',
    artist: 'FireBeats',
    album: 'Rebirth',
    genre: 'Trap',
    releaseDate: '2024-03-15',
    audioUrl: '/audio/rising-phoenix.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    streams: 1321456,
    tokenPrice: 36.92,
    tradeVolume: 756234,
    priceChange24h: 19.8,
    trendingScore: 84.1,
    hoursAgo: 6
  },
  {
    id: 'trending-4',
    title: 'Crypto Anthem',
    artist: 'BlockBeats',
    album: 'Digital Gold',
    genre: 'Hip Hop',
    releaseDate: '2024-03-15',
    audioUrl: '/audio/crypto-anthem.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 1187543,
    tokenPrice: 29.84,
    tradeVolume: 643210,
    priceChange24h: 15.4,
    trendingScore: 78.9,
    hoursAgo: 8
  },
  {
    id: 'trending-5',
    title: 'Stellar Waves',
    artist: 'CosmicDJ',
    album: 'Galaxy Sound',
    genre: 'Ambient',
    releaseDate: '2024-03-14',
    audioUrl: '/audio/stellar-waves.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
    streams: 987654,
    tokenPrice: 33.21,
    tradeVolume: 456789,
    priceChange24h: 12.7,
    trendingScore: 72.5,
    hoursAgo: 12
  },
  {
    id: 'trending-6',
    title: 'Bass Drop Nation',
    artist: 'SubWave',
    album: 'Heavy Frequencies',
    genre: 'Dubstep',
    releaseDate: '2024-03-14',
    audioUrl: '/audio/bass-drop-nation.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    streams: 856432,
    tokenPrice: 27.89,
    tradeVolume: 398765,
    priceChange24h: 9.3,
    trendingScore: 68.2,
    hoursAgo: 16
  }
];

const timeFilters = [
  { label: 'Last 24 Hours', value: '24h', active: true },
  { label: 'Last 7 Days', value: '7d', active: false },
  { label: 'Last 30 Days', value: '30d', active: false }
];

export default function TrendingPage() {
  const [playingSong, setPlayingSong] = useState<string | null>(null);
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set());
  const [activeFilter, setActiveFilter] = useState('24h');

  const handlePlay = (songId: string) => {
    setPlayingSong(playingSong === songId ? null : songId);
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

  const handleShare = (songId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/song/${songId}`);
    alert('Song link copied to clipboard!');
  };

  const handleSongClick = (songId: string) => {
    window.location.href = `/song/${songId}`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <FireSolidIcon className="h-8 w-8 text-red-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Trending</h1>
              <p className="text-gray-600">Hottest tracks rising on Soundao</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Updated every 5 minutes</p>
            <p className="text-lg font-semibold text-gray-900">{trendingSongs.length} trending songs</p>
          </div>
        </div>

        {/* Time Filters */}
        <div className="flex space-x-2 mb-8">
          {timeFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? 'bg-red-100 text-red-700 border border-red-300'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Trending Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-6 border border-red-200">
            <div className="flex items-center">
              <FireIcon className="h-8 w-8 text-red-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">Hottest Track</p>
                <p className="text-lg font-bold text-red-900">Viral Synth</p>
                <p className="text-xs text-red-700">95.2 trending score</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
            <div className="flex items-center">
              <ArrowTrendingUpIcon className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Best Performance</p>
                <p className="text-lg font-bold text-green-900">+34.7%</p>
                <p className="text-xs text-green-700">24h price change</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
            <div className="flex items-center">
              <ClockIcon className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Newest Entry</p>
                <p className="text-lg font-bold text-blue-900">2 hours ago</p>
                <p className="text-xs text-blue-700">Viral Synth</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trending List */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-semibold text-gray-900">Trending Now</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {trendingSongs.map((song, index) => (
              <div key={song.id} className="px-6 py-4 hover:bg-gray-50 transition-colors relative z-10">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    <FireIcon className={`h-5 w-5 ${
                      index < 3 ? 'text-red-500' : 'text-gray-400'
                    }`} />
                  </div>

                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{song.title}</p>
                    <p className="text-sm text-gray-500 truncate">{song.artist} • {song.genre}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm font-semibold text-red-600">{song.trendingScore}</p>
                    <p className="text-xs text-gray-500">trending score</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-gray-900">{(song.streams / 1000000).toFixed(1)}M</p>
                    <p className="text-xs text-gray-500">streams</p>
                  </div>

                  <div className="text-center">
                    <p className={`text-sm font-semibold ${song.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {song.priceChange24h >= 0 ? '+' : ''}{song.priceChange24h}%
                    </p>
                    <p className="text-xs text-gray-500">24h change</p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">{song.hoursAgo}h ago</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Song Cards Grid */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Songs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trendingSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                isPlaying={playingSong === song.id}
                isLiked={likedSongs.has(song.id)}
                onPlay={() => handlePlay(song.id)}
                onLike={() => handleLike(song.id)}
                onShare={() => handleShare(song.id)}
                onClick={() => handleSongClick(song.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}