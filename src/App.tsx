import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import MainPage from './pages/MainPage';
import SongDetailPage from './pages/SongDetailPage';
import TradingPage from './pages/TradingPage';
import CoinTradingPage from './pages/CoinTradingPage';
import EnhancedUserProfilePage from './pages/EnhancedUserProfilePage';
import CreateMusicPage from './pages/CreateMusicPage';

interface User {
  username: string;
  profileImage: string;
  tokensOwned: number;
  nftsOwned: number;
}

function App() {
  const [user, setUser] = useState<User | undefined>();

  const handleWalletConnect = () => {
    // Mock wallet connection
    setUser({
      username: 'CryptoMusicLover',
      profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
      tokensOwned: 1247,
      nftsOwned: 23
    });
  };

  return (
    <Router>
      <Layout user={user} onWalletConnect={handleWalletConnect}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/song/:id" element={<SongDetailPage />} />
          <Route path="/trading" element={<TradingPage />} />
          <Route path="/coin/:id" element={<CoinTradingPage />} />
          <Route path="/profile" element={<EnhancedUserProfilePage />} />
          <Route path="/charts" element={<TradingPage />} />
          <Route path="/trending" element={<MainPage />} />
          <Route path="/new" element={<MainPage />} />
          <Route path="/artists" element={<MainPage />} />
          <Route path="/create" element={<CreateMusicPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;