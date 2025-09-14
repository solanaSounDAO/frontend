export interface SongData {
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
  description?: string;
  totalSupply?: number;
  circulatingSupply?: number;
  holders?: number;
}

export interface User {
  username: string;
  profileImage: string;
  tokensOwned: number;
  nftsOwned: number;
  joinDate: string;
  songsReleased: Song[];
  walletAddress: string;
  totalPortfolioValue: number;
  totalEarnings: number;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  releaseDate: string;
  streams: number;
  earnings: number;
  tokensOwned: number;
  tokenPrice: number;
}

export interface PortfolioItem {
  songId: string;
  title: string;
  artist: string;
  coverUrl: string;
  tokensOwned: number;
  currentPrice: number;
  purchasePrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface TradingData {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  tokenPrice: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  streams: number;
  holders: number;
}

export interface TradeActivity {
  type: 'buy' | 'sell';
  song: string;
  artist: string;
  amount: number;
  price: number;
  date: string;
  time: string;
}