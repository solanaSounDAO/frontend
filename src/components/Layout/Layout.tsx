import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import PlaybackProgressBar from '../UI/PlaybackProgressBar';
import BackgroundParticles from '../UI/BackgroundParticles';

interface User {
  username: string;
  profileImage: string;
  tokensOwned: number;
  nftsOwned: number;
}

interface Song {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  duration?: number;
}

interface LayoutProps {
  children: React.ReactNode;
  user?: User;
  onWalletConnect: () => void;
}

export default function Layout({ children, user, onWalletConnect }: LayoutProps) {
  const [currentSong] = useState<Song | null>({
    id: 'demo-song',
    title: 'Electric Dreams',
    artist: 'Neon Vibes',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: '',
    duration: 180
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(45);
  const [duration] = useState(180);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      <Header user={user} onWalletConnect={onWalletConnect} />
      <div className="flex relative z-10">
        <Sidebar />
        <main className="flex-1 p-6 pb-24 bg-white/60 relative">
          <BackgroundParticles />
          {children}
        </main>
      </div>
      <PlaybackProgressBar
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        currentSong={currentSong ? {
          title: currentSong.title,
          artist: currentSong.artist,
          coverUrl: currentSong.coverUrl
        } : undefined}
        onPlay={handlePlay}
        onPause={handlePause}
        onSeek={handleSeek}
      />
    </div>
  );
}