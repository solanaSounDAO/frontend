import React, { useState } from 'react';
import { PlayIcon, PauseIcon, TrophyIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline';
import { TrophyIcon as TrophySolidIcon } from '@heroicons/react/24/solid';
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
  rank: number;
  weeklyGrowth: number;
}

const topChartsSongs: Song[] = [
  {
    id: 'chart-1',
    title: 'Quantum Beats',
    artist: 'CyberSonic',
    album: 'Digital Revolution',
    genre: 'Electronic',
    releaseDate: '2024-03-15',
    audioUrl: '/audio/quantum-beats.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 2847392,
    tokenPrice: 45.67,
    tradeVolume: 892847,
    priceChange24h: 12.4,
    rank: 1,
    weeklyGrowth: 18.5
  },
  {
    id: 'chart-2',
    title: 'Neon Dreams',
    artist: 'SynthWave',
    album: 'Retro Future',
    genre: 'Synthwave',
    releaseDate: '2024-03-12',
    audioUrl: '/audio/neon-dreams.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
    streams: 2654821,
    tokenPrice: 38.92,
    tradeVolume: 756234,
    priceChange24h: 8.7,
    rank: 2,
    weeklyGrowth: 15.2
  },
  {
    id: 'chart-3',
    title: 'Cosmic Voyage',
    artist: 'SpaceBeat',
    album: 'Interstellar',
    genre: 'Ambient',
    releaseDate: '2024-03-10',
    audioUrl: '/audio/cosmic-voyage.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    streams: 2321456,
    tokenPrice: 42.15,
    tradeVolume: 678945,
    priceChange24h: -2.3,
    rank: 3,
    weeklyGrowth: 9.8
  },
  {
    id: 'chart-4',
    title: 'Bass Revolution',
    artist: 'DropZone',
    album: 'Heavy Beats',
    genre: 'Dubstep',
    releaseDate: '2024-03-08',
    audioUrl: '/audio/bass-revolution.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 2187543,
    tokenPrice: 35.84,
    tradeVolume: 543210,
    priceChange24h: 5.6,
    rank: 4,
    weeklyGrowth: 12.3
  },
  {
    id: 'chart-5',
    title: 'Urban Pulse',
    artist: 'CityBeats',
    album: 'Street Symphony',
    genre: 'Hip Hop',
    releaseDate: '2024-03-05',
    audioUrl: '/audio/urban-pulse.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 1987654,
    tokenPrice: 29.47,
    tradeVolume: 487321,
    priceChange24h: -1.8,
    rank: 5,
    weeklyGrowth: 7.4
  }
];

export default function TopChartsPage() {
  const [playingSong, setPlayingSong] = useState<string | null>(null);
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set());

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
    // Navigate to song detail page
    window.location.href = `/song/${songId}`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <TrophySolidIcon className="h-8 w-8 text-yellow-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Top Charts</h1>
              <p className="text-gray-600">The most popular tracks on Soundao</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Updated every hour</p>
            <p className="text-lg font-semibold text-gray-900">5 songs charting</p>
          </div>
        </div>

        {/* Chart Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
            <div className="flex items-center">
              <TrophyIcon className="h-8 w-8 text-yellow-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">Chart Leader</p>
                <p className="text-lg font-bold text-yellow-900">Quantum Beats</p>
                <p className="text-xs text-yellow-700">by CyberSonic</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
            <div className="flex items-center">
              <ArrowTrendingUpIcon className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Biggest Gainer</p>
                <p className="text-lg font-bold text-green-900">+18.5%</p>
                <p className="text-xs text-green-700">This week</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
            <div className="flex items-center">
              <PlayIcon className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Total Streams</p>
                <p className="text-lg font-bold text-blue-900">12.1M</p>
                <p className="text-xs text-blue-700">Top 5 songs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-semibold text-gray-900">Top 5 Songs</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {topChartsSongs.map((song, index) => (
              <div key={song.id} className="px-6 py-4 hover:bg-gray-50 transition-colors relative z-10">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    <span className={`text-lg font-bold ${
                      index === 0 ? 'text-yellow-500' :
                      index === 1 ? 'text-gray-400' :
                      index === 2 ? 'text-amber-600' : 'text-gray-600'
                    }`}>
                      #{song.rank}
                    </span>
                  </div>

                  <button
                    onClick={() => handlePlay(song.id)}
                    className="bg-blue-600 hover:bg-blue-700 rounded-full p-2 transition-colors"
                  >
                    {playingSong === song.id ? (
                      <PauseIcon className="h-4 w-4 text-white" />
                    ) : (
                      <PlayIcon className="h-4 w-4 text-white" />
                    )}
                  </button>

                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{song.title}</p>
                    <p className="text-sm text-gray-500 truncate">{song.artist}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-900">{(song.streams / 1000000).toFixed(1)}M streams</p>
                    <p className={`text-sm ${song.weeklyGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {song.weeklyGrowth >= 0 ? '+' : ''}{song.weeklyGrowth}% weekly
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">${song.tokenPrice}</p>
                    <p className={`text-sm ${song.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {song.priceChange24h >= 0 ? '+' : ''}{song.priceChange24h}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Song Cards Grid */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Songs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {topChartsSongs.map((song) => (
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