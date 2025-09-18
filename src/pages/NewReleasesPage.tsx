import React, { useState } from 'react';
import { ClockIcon, CalendarIcon, StarIcon } from '@heroicons/react/24/outline';
import { ClockIcon as ClockSolidIcon } from '@heroicons/react/24/solid';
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
  daysAgo: number;
  isNew: boolean;
}

const newReleases: Song[] = [
  {
    id: 'new-1',
    title: 'Fresh Drops',
    artist: 'NewSound',
    album: 'Latest Beats',
    genre: 'Electronic',
    releaseDate: '2024-03-17',
    audioUrl: '/audio/fresh-drops.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
    streams: 45392,
    tokenPrice: 18.45,
    tradeVolume: 124589,
    priceChange24h: 0,
    daysAgo: 0,
    isNew: true
  },
  {
    id: 'new-2',
    title: 'Morning Glory',
    artist: 'DawnBeats',
    album: 'Sunrise Sessions',
    genre: 'Chill',
    releaseDate: '2024-03-17',
    audioUrl: '/audio/morning-glory.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 32145,
    tokenPrice: 15.67,
    tradeVolume: 87456,
    priceChange24h: 0,
    daysAgo: 0,
    isNew: true
  },
  {
    id: 'new-3',
    title: 'Digital Renaissance',
    artist: 'TechArtist',
    album: 'Neo Classical',
    genre: 'Classical',
    releaseDate: '2024-03-16',
    audioUrl: '/audio/digital-renaissance.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    streams: 78932,
    tokenPrice: 22.34,
    tradeVolume: 198765,
    priceChange24h: 3.2,
    daysAgo: 1,
    isNew: true
  },
  {
    id: 'new-4',
    title: 'Neon Nights',
    artist: 'RetroWave',
    album: 'Synthwave Collection',
    genre: 'Synthwave',
    releaseDate: '2024-03-16',
    audioUrl: '/audio/neon-nights.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 156432,
    tokenPrice: 28.91,
    tradeVolume: 345678,
    priceChange24h: 5.7,
    daysAgo: 1,
    isNew: true
  },
  {
    id: 'new-5',
    title: 'Future Bass',
    artist: 'BassMaster',
    album: 'Electronic Dreams',
    genre: 'Future Bass',
    releaseDate: '2024-03-15',
    audioUrl: '/audio/future-bass.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
    streams: 234567,
    tokenPrice: 31.45,
    tradeVolume: 456789,
    priceChange24h: 8.3,
    daysAgo: 2,
    isNew: false
  },
  {
    id: 'new-6',
    title: 'Urban Legends',
    artist: 'CitySound',
    album: 'Street Tales',
    genre: 'Hip Hop',
    releaseDate: '2024-03-15',
    audioUrl: '/audio/urban-legends.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    streams: 187543,
    tokenPrice: 26.78,
    tradeVolume: 298765,
    priceChange24h: 4.1,
    daysAgo: 2,
    isNew: false
  },
  {
    id: 'new-7',
    title: 'Ambient Dreams',
    artist: 'DreamScape',
    album: 'Ethereal Sounds',
    genre: 'Ambient',
    releaseDate: '2024-03-14',
    audioUrl: '/audio/ambient-dreams.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    streams: 143256,
    tokenPrice: 19.23,
    tradeVolume: 165432,
    priceChange24h: -1.2,
    daysAgo: 3,
    isNew: false
  },
  {
    id: 'new-8',
    title: 'Rock Revolution',
    artist: 'ModernRock',
    album: 'Electric Energy',
    genre: 'Rock',
    releaseDate: '2024-03-14',
    audioUrl: '/audio/rock-revolution.mp3',
    coverUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    streams: 198765,
    tokenPrice: 34.56,
    tradeVolume: 387654,
    priceChange24h: 6.8,
    daysAgo: 3,
    isNew: false
  }
];

const timeFilters = [
  { label: 'Today', value: 'today', active: true },
  { label: 'This Week', value: 'week', active: false },
  { label: 'This Month', value: 'month', active: false }
];

export default function NewReleasesPage() {
  const [playingSong, setPlayingSong] = useState<string | null>(null);
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set());
  const [activeFilter, setActiveFilter] = useState('today');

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

  const filteredSongs = newReleases.filter(song => {
    if (activeFilter === 'today') return song.daysAgo === 0;
    if (activeFilter === 'week') return song.daysAgo <= 7;
    return song.daysAgo <= 30;
  });

  const todayReleases = newReleases.filter(song => song.daysAgo === 0);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <ClockSolidIcon className="h-8 w-8 text-blue-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">New Releases</h1>
              <p className="text-gray-600">Fresh tracks just dropped on Soundao</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Updated daily</p>
            <p className="text-lg font-semibold text-gray-900">{newReleases.length} new songs</p>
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
                  ? 'bg-blue-100 text-blue-700 border border-blue-300'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Release Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
            <div className="flex items-center">
              <ClockIcon className="h-8 w-8 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">Latest Release</p>
                <p className="text-lg font-bold text-blue-900">Fresh Drops</p>
                <p className="text-xs text-blue-700">Just released</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
            <div className="flex items-center">
              <CalendarIcon className="h-8 w-8 text-green-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">Today's Releases</p>
                <p className="text-lg font-bold text-green-900">{todayReleases.length}</p>
                <p className="text-xs text-green-700">New tracks</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
            <div className="flex items-center">
              <StarIcon className="h-8 w-8 text-purple-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-purple-800">Best New Song</p>
                <p className="text-lg font-bold text-purple-900">Rock Revolution</p>
                <p className="text-xs text-purple-700">+6.8% growth</p>
              </div>
            </div>
          </div>
        </div>

        {/* New Releases List */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-semibold text-gray-900">
              {activeFilter === 'today' ? 'Released Today' :
               activeFilter === 'week' ? 'This Week\'s Releases' :
               'This Month\'s Releases'}
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredSongs.map((song) => (
              <div key={song.id} className="px-6 py-4 hover:bg-gray-50 transition-colors relative z-10">
                <div className="flex items-center space-x-4">
                  {song.isNew && (
                    <div className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                      NEW
                    </div>
                  )}

                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{song.title}</p>
                    <p className="text-sm text-gray-500 truncate">{song.artist} • {song.album}</p>
                    <p className="text-xs text-gray-400">{song.genre}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-gray-900">{(song.streams / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-gray-500">streams</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900">${song.tokenPrice}</p>
                    <p className={`text-xs ${song.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {song.priceChange24h >= 0 ? '+' : ''}{song.priceChange24h}%
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {song.daysAgo === 0 ? 'Today' : `${song.daysAgo} day${song.daysAgo > 1 ? 's' : ''} ago`}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Song Cards Grid */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">New Releases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSongs.map((song) => (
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