import React from 'react';
import { PlayIcon, PauseIcon, HeartIcon, ShareIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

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

interface SongCardProps {
  song: SongData;
  isPlaying?: boolean;
  isLiked?: boolean;
  onPlay: () => void;
  onLike: () => void;
  onShare: () => void;
  onClick: () => void;
}

export default function SongCard({
  song,
  isPlaying = false,
  isLiked = false,
  onPlay,
  onLike,
  onShare,
  onClick
}: SongCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors cursor-pointer group">
      <div className="relative" onClick={onClick}>
        <img
          src={song.coverUrl}
          alt={`${song.title} cover`}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlay();
            }}
            className="bg-purple-600 hover:bg-purple-700 rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform"
          >
            {isPlaying ? (
              <PauseIcon className="h-6 w-6 text-white" />
            ) : (
              <PlayIcon className="h-6 w-6 text-white ml-1" />
            )}
          </button>
        </div>
        
        {/* Genre badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
            {song.genre}
          </span>
        </div>
      </div>

      <div className="p-4" onClick={onClick}>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold truncate">{song.title}</h3>
            <p className="text-gray-400 text-sm truncate">{song.artist}</p>
            <p className="text-gray-500 text-xs mt-1">{song.album}</p>
          </div>
          
          <div className="flex items-center space-x-2 ml-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLike();
              }}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              {isLiked ? (
                <HeartSolidIcon className="h-5 w-5 text-red-500" />
              ) : (
                <HeartIcon className="h-5 w-5" />
              )}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare();
              }}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ShareIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-gray-500">Streams</p>
            <p className="text-white font-medium">{formatNumber(song.streams)}</p>
          </div>
          <div>
            <p className="text-gray-500">Token Price</p>
            <div className="flex items-center space-x-1">
              <p className="text-white font-medium">${song.tokenPrice.toFixed(2)}</p>
              <span className={`text-xs ${song.priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {song.priceChange24h >= 0 ? '+' : ''}{song.priceChange24h.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Trade Volume */}
        <div className="mt-2">
          <p className="text-gray-500 text-xs">24h Volume</p>
          <p className="text-purple-400 font-medium text-sm">${formatNumber(song.tradeVolume)}</p>
        </div>
      </div>
    </div>
  );
}