import React from 'react';
import { PlayIcon, PauseIcon, HeartIcon, ShareIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import AnimatedNumber from './AnimatedNumber';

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
    <div className="bg-white rounded-lg overflow-hidden hover:bg-gray-50 transition-all duration-300 ease-out cursor-pointer group border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] relative z-10">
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
            className={`bg-blue-600 hover:bg-blue-700 rounded-full p-3 transform scale-90 group-hover:scale-100 transition-all duration-300 ease-out hover:scale-110 active:scale-95 ${isPlaying ? 'animate-pulse ring-4 ring-blue-300' : ''}`}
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
            <h3 className="text-gray-900 font-semibold truncate">{song.title}</h3>
            <p className="text-gray-600 text-sm truncate">{song.artist}</p>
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
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ShareIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-gray-500">Streams</p>
            <p className="text-gray-900 font-medium">{formatNumber(song.streams)}</p>
          </div>
          <div>
            <p className="text-gray-500">Token Price</p>
            <div className="flex items-center space-x-1">
              <AnimatedNumber
                value={song.tokenPrice}
                prefix="$"
                decimals={2}
                className="text-gray-900 font-medium"
              />
              <span className={`text-xs transition-colors duration-300 ${song.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <AnimatedNumber
                  value={song.priceChange24h}
                  prefix={song.priceChange24h >= 0 ? '+' : ''}
                  suffix="%"
                  decimals={1}
                />
              </span>
            </div>
          </div>
        </div>

        {/* Trade Volume */}
        <div className="mt-2">
          <p className="text-gray-500 text-xs">24h Volume</p>
          <AnimatedNumber
            value={song.tradeVolume}
            prefix="$"
            decimals={0}
            className="text-blue-600 font-medium text-sm"
          />
        </div>
      </div>
    </div>
  );
}