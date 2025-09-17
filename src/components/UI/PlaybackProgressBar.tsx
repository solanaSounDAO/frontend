import React, { useEffect, useState } from 'react';
import { PlayIcon, PauseIcon, BackwardIcon, ForwardIcon, SpeakerWaveIcon, QueueListIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface PlaybackProgressBarProps {
  isPlaying?: boolean;
  currentTime?: number;
  duration?: number;
  currentSong?: {
    title: string;
    artist: string;
    coverUrl: string;
  };
  onPlay?: () => void;
  onPause?: () => void;
  onSeek?: (time: number) => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onLike?: () => void;
  isLiked?: boolean;
  volume?: number;
  onVolumeChange?: (volume: number) => void;
}

export default function PlaybackProgressBar({
  isPlaying = false,
  currentTime = 0,
  duration = 0,
  currentSong,
  onPlay,
  onPause,
  onSeek,
  onNext,
  onPrevious,
  onLike,
  isLiked = false,
  volume = 0.8,
  onVolumeChange
}: PlaybackProgressBarProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState(0);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;

    if (onSeek) {
      onSeek(newTime);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;
    setIsDragging(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    setDragTime(newTime);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const progressBar = document.querySelector('.progress-bar') as HTMLDivElement;
      if (!progressBar || !duration) return;

      const rect = progressBar.getBoundingClientRect();
      const mouseX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const newTime = (mouseX / rect.width) * duration;
      setDragTime(newTime);
    };

    const handleMouseUp = () => {
      if (onSeek) {
        onSeek(dragTime);
      }
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragTime, duration, onSeek]);

  const progressPercentage = duration > 0 ? ((isDragging ? dragTime : currentTime) / duration) * 100 : 0;

  if (!currentSong) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 shadow-lg">
      {/* Progress bar at the very top */}
      <div
        className="progress-bar w-full h-1 bg-gray-200 cursor-pointer group"
        onClick={handleProgressClick}
        onMouseDown={handleMouseDown}
      >
        <div
          className="h-full bg-blue-600 relative transition-all duration-150 group-hover:bg-blue-500"
          style={{ width: `${progressPercentage}%` }}
        >
          <div
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full shadow-lg transition-opacity ${
              isDragging || progressPercentage > 0 ? 'opacity-100' : 'opacity-0'
            } group-hover:opacity-100`}
          />
        </div>
      </div>

      {/* Main player bar */}
      <div className="px-4 py-2">
        <div className="grid grid-cols-3 items-center">

          {/* Left: Song Info */}
          <div className="flex items-center space-x-3 min-w-0">
            <img
              src={currentSong.coverUrl}
              alt={`${currentSong.title} cover`}
              className="w-14 h-14 rounded object-cover flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-gray-900 text-sm font-medium truncate hover:underline cursor-pointer">
                {currentSong.title}
              </h4>
              <p className="text-gray-500 text-xs truncate hover:underline cursor-pointer">
                {currentSong.artist}
              </p>
            </div>
            <button
              onClick={onLike}
              className="text-gray-400 hover:text-red-500 transition-colors ml-2 flex-shrink-0"
            >
              {isLiked ? (
                <HeartSolidIcon className="h-5 w-5 text-red-500" />
              ) : (
                <HeartIcon className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Center: Controls and Time */}
          <div className="flex flex-col items-center space-y-2">
            <div className="flex items-center space-x-4">
              <button
                onClick={onPrevious}
                className="text-gray-600 hover:text-gray-900 transition-colors"
                disabled={!onPrevious}
              >
                <BackwardIcon className="h-6 w-6" />
              </button>

              <button
                onClick={isPlaying ? onPause : onPlay}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition-all hover:scale-105"
              >
                {isPlaying ? (
                  <PauseIcon className="h-6 w-6" />
                ) : (
                  <PlayIcon className="h-6 w-6 ml-0.5" />
                )}
              </button>

              <button
                onClick={onNext}
                className="text-gray-600 hover:text-gray-900 transition-colors"
                disabled={!onNext}
              >
                <ForwardIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <span className="font-mono">
                {formatTime(isDragging ? dragTime : currentTime)}
              </span>
              <span>/</span>
              <span className="font-mono">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: Volume and Queue */}
          <div className="flex items-center justify-end space-x-4">
            <button
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <QueueListIcon className="h-6 w-6" />
            </button>

            <div className="flex items-center space-x-2">
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <SpeakerWaveIcon className="h-5 w-5" />
              </button>
              <div className="w-20 h-1 bg-gray-300 rounded-full">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${volume * 100}%` }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}