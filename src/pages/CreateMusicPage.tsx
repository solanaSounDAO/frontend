import React, { useState } from 'react';
import {
  SparklesIcon,
  PhotoIcon,
  ClockIcon,
  PlayIcon,
  PauseIcon,
  DocumentArrowDownIcon,
  ShareIcon,
  HeartIcon,
  MusicalNoteIcon,
  MicrophoneIcon,
  SpeakerWaveIcon
} from '@heroicons/react/24/outline';

interface GeneratedTrack {
  id: string;
  title: string;
  duration: string;
  genre: string;
  mood: string;
  audioUrl: string;
  createdAt: string;
}

const moods = [
  'Energetic', 'Calm', 'Happy', 'Melancholic', 'Mysterious', 'Romantic', 
  'Uplifting', 'Dark', 'Peaceful', 'Intense', 'Dreamy', 'Aggressive'
];

const genres = [
  'Electronic', 'Hip Hop', 'Pop', 'Rock', 'Jazz', 'Classical', 
  'Ambient', 'House', 'Techno', 'R&B', 'Country', 'Folk'
];

const themes = [
  'Gaming', 'Meditation', 'Workout', 'Study', 'Party', 'Romance',
  'Travel', 'Nature', 'Urban', 'Retro', 'Futuristic', 'Cinematic'
];

const staffPicks: GeneratedTrack[] = [
  {
    id: '1',
    title: 'Digital Sunset',
    duration: '3:24',
    genre: 'Electronic',
    mood: 'Dreamy',
    audioUrl: '/audio/digital-sunset.mp3',
    createdAt: '2 hours ago'
  },
  {
    id: '2',
    title: 'Urban Pulse',
    duration: '2:45',
    genre: 'Hip Hop',
    mood: 'Energetic',
    audioUrl: '/audio/urban-pulse.mp3',
    createdAt: '5 hours ago'
  },
  {
    id: '3',
    title: 'Cosmic Journey',
    duration: '4:12',
    genre: 'Ambient',
    mood: 'Mysterious',
    audioUrl: '/audio/cosmic-journey.mp3',
    createdAt: '1 day ago'
  }
];

export default function CreateMusicPage() {
  const [prompt, setPrompt] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedMood, setSelectedMood] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('');
  const [duration, setDuration] = useState(120); // in seconds
  const [isGenerating, setIsGenerating] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedMusic, setUploadedMusic] = useState<File | null>(null);
  const [uploadedMusicUrl, setUploadedMusicUrl] = useState<string | null>(null);
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const [generatedTracks, setGeneratedTracks] = useState<GeneratedTrack[]>([]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMusicUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if it's an audio file
      if (file.type.startsWith('audio/')) {
        setUploadedMusic(file);
        const url = URL.createObjectURL(file);
        setUploadedMusicUrl(url);
      } else {
        alert('Please select a valid audio file (MP3, WAV, etc.)');
      }
    }
  };

  const handleUploadToMarketplace = () => {
    if (uploadedMusic) {
      // Create a new track entry for uploaded music
      const newTrack: GeneratedTrack = {
        id: Date.now().toString(),
        title: uploadedMusic.name.replace(/\.[^/.]+$/, ''), // Remove file extension
        duration: '0:00', // Will be calculated when audio loads
        genre: selectedGenre || 'Unknown',
        mood: selectedMood || 'Unknown',
        audioUrl: uploadedMusicUrl || '',
        createdAt: 'Just uploaded'
      };

      setGeneratedTracks([newTrack, ...generatedTracks]);

      // Reset upload state
      setUploadedMusic(null);
      setUploadedMusicUrl(null);

      alert('Music uploaded successfully!');
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      const newTrack: GeneratedTrack = {
        id: Date.now().toString(),
        title: prompt || 'Generated Track',
        duration: formatDuration(duration),
        genre: selectedGenre || 'Electronic',
        mood: selectedMood || 'Energetic',
        audioUrl: '/audio/generated-track.mp3',
        createdAt: 'Just now'
      };
      
      setGeneratedTracks([newTrack, ...generatedTracks]);
      setIsGenerating(false);
    }, 3000);
  };

  const handlePlay = (trackId: string) => {
    setPlayingTrack(playingTrack === trackId ? null : trackId);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <SparklesIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">Create Music with AI</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Generate unique, royalty-free music tracks using AI. Perfect for content creators,
            podcasters, and anyone looking to create custom soundtracks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 z-10 relative">
          {/* Creation Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm mb-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Create Your Track</h2>

              {/* Input Methods */}
              <div className="space-y-6">
                {/* Text Prompt */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Describe your music
                  </label>
                  <div className="relative">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g., Upbeat electronic track for a workout video, energetic and motivating..."
                      className="w-full h-24 px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    />
                    <MusicalNoteIcon className="absolute top-3 right-3 h-5 w-5 text-gray-400" />
                  </div>
                </div>

                {/* OR Divider */}
                <div className="flex items-center">
                  <div className="flex-1 border-t border-gray-300"></div>
                  <span className="px-4 text-gray-500 text-sm">OR</span>
                  <div className="flex-1 border-t border-gray-300"></div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Upload an image for inspiration
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors bg-gray-50"
                    >
                      {uploadedImage ? (
                        <img src={uploadedImage} alt="Uploaded" className="max-h-full max-w-full object-contain rounded" />
                      ) : (
                        <>
                          <PhotoIcon className="h-8 w-8 text-gray-400 mb-2" />
                          <span className="text-gray-500">Click to upload image</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* OR Divider */}
                <div className="flex items-center">
                  <div className="flex-1 border-t border-gray-300"></div>
                  <span className="px-4 text-gray-500 text-sm">OR</span>
                  <div className="flex-1 border-t border-gray-300"></div>
                </div>

                {/* Music Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Upload your own music
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleMusicUpload}
                      className="hidden"
                      id="music-upload"
                    />
                    <label
                      htmlFor="music-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors bg-gray-50"
                    >
                      {uploadedMusic ? (
                        <div className="flex flex-col items-center">
                          <SpeakerWaveIcon className="h-8 w-8 text-blue-500 mb-2" />
                          <span className="text-gray-900 font-medium">{uploadedMusic.name}</span>
                          <span className="text-gray-500 text-sm">{(uploadedMusic.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                      ) : (
                        <>
                          <MusicalNoteIcon className="h-8 w-8 text-gray-400 mb-2" />
                          <span className="text-gray-500">Click to upload audio file</span>
                          <span className="text-gray-400 text-xs mt-1">MP3, WAV, FLAC supported</span>
                        </>
                      )}
                    </label>
                  </div>

                  {/* Music Preview and Upload */}
                  {uploadedMusic && uploadedMusicUrl && (
                    <div className="mt-4 space-y-4">
                      {/* Audio Preview */}
                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-700">Preview</span>
                          <button
                            onClick={() => {
                              const audio = document.getElementById('uploaded-audio') as HTMLAudioElement;
                              if (audio.paused) {
                                audio.play();
                                setPlayingTrack('uploaded');
                              } else {
                                audio.pause();
                                setPlayingTrack(null);
                              }
                            }}
                            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
                          >
                            {playingTrack === 'uploaded' ? (
                              <PauseIcon className="h-5 w-5" />
                            ) : (
                              <PlayIcon className="h-5 w-5" />
                            )}
                            <span className="text-sm">
                              {playingTrack === 'uploaded' ? 'Pause' : 'Play'}
                            </span>
                          </button>
                        </div>
                        <audio
                          id="uploaded-audio"
                          src={uploadedMusicUrl}
                          className="w-full"
                          controls
                          onEnded={() => setPlayingTrack(null)}
                        />
                      </div>

                      {/* Upload to Marketplace Button */}
                      <button
                        onClick={handleUploadToMarketplace}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
                      >
                        <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                        Upload to Marketplace
                      </button>
                    </div>
                  )}
                </div>

                {/* Genre, Mood, Theme Selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
                    <select
                      value={selectedGenre}
                      onChange={(e) => setSelectedGenre(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Genre</option>
                      {genres.map((genre) => (
                        <option key={genre} value={genre}>{genre}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
                    <select
                      value={selectedMood}
                      onChange={(e) => setSelectedMood(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Mood</option>
                      {moods.map((mood) => (
                        <option key={mood} value={mood}>{mood}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                    <select
                      value={selectedTheme}
                      onChange={(e) => setSelectedTheme(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Theme</option>
                      {themes.map((theme) => (
                        <option key={theme} value={theme}>{theme}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Duration Slider */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Duration: {formatDuration(duration)}
                  </label>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">0:05</span>
                    <input
                      type="range"
                      min="5"
                      max="1500"
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #2563eb 0%, #2563eb ${((duration - 5) / 1495) * 100}%, #e5e7eb ${((duration - 5) / 1495) * 100}%, #e5e7eb 100%)`
                      }}
                    />
                    <span className="text-sm text-gray-500">25:00</span>
                  </div>
                </div>

                {/* Generate Button */}
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || (!prompt && !uploadedImage)}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="h-5 w-5" />
                      <span>Generate Track</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Generated Tracks */}
            {generatedTracks.length > 0 && (
              <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold mb-6 text-gray-900">Your Generated Tracks</h3>
                <div className="space-y-4">
                  {generatedTracks.map((track) => (
                    <div key={track.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handlePlay(track.id)}
                          className="bg-blue-600 hover:bg-blue-700 rounded-full p-2 transition-colors"
                        >
                          {playingTrack === track.id ? (
                            <PauseIcon className="h-4 w-4 text-white" />
                          ) : (
                            <PlayIcon className="h-4 w-4 text-white" />
                          )}
                        </button>
                        <div>
                          <h4 className="text-gray-900 font-medium">{track.title}</h4>
                          <p className="text-gray-600 text-sm">
                            {track.genre} • {track.mood} • {track.duration} • {track.createdAt}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                          <HeartIcon className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <ShareIcon className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <DocumentArrowDownIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold mb-4 text-gray-900">Today's Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MicrophoneIcon className="h-4 w-4 text-blue-600" />
                    <span className="text-gray-600 text-sm">Tracks Created</span>
                  </div>
                  <span className="text-gray-900 font-medium">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <SpeakerWaveIcon className="h-4 w-4 text-green-600" />
                    <span className="text-gray-600 text-sm">Active Users</span>
                  </div>
                  <span className="text-gray-900 font-medium">892</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="h-4 w-4 text-orange-600" />
                    <span className="text-gray-600 text-sm">Avg. Generation</span>
                  </div>
                  <span className="text-gray-900 font-medium">2.3s</span>
                </div>
              </div>
            </div>

            {/* Staff Picks */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold mb-4 text-gray-900">Staff Picks</h3>
              <div className="space-y-3">
                {staffPicks.map((track) => (
                  <div key={track.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <button
                      onClick={() => handlePlay(track.id)}
                      className="bg-blue-600 hover:bg-blue-700 rounded-full p-2 transition-colors flex-shrink-0"
                    >
                      {playingTrack === track.id ? (
                        <PauseIcon className="h-3 w-3 text-white" />
                      ) : (
                        <PlayIcon className="h-3 w-3 text-white" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-900 text-sm font-medium truncate">{track.title}</h4>
                      <p className="text-gray-600 text-xs">{track.genre} • {track.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage Tips */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold mb-4 text-gray-900">Pro Tips</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• Be specific in your descriptions for better results</p>
                <p>• Combine multiple moods for unique sounds</p>
                <p>• Upload reference images for visual inspiration</p>
                <p>• Experiment with different durations</p>
                <p>• Save your favorites for future reference</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}