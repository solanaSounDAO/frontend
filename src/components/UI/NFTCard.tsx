import React from 'react';
import { HeartIcon, ShareIcon, EyeIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface NFTData {
  id: string;
  name: string;
  collection: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  floorPrice: number;
  lastSale: number;
  artist: string;
}

interface NFTCardProps {
  nft: NFTData;
  isLiked?: boolean;
  onLike: () => void;
  onShare: () => void;
  onClick: () => void;
}

export default function NFTCard({
  nft,
  isLiked = false,
  onLike,
  onShare,
  onClick
}: NFTCardProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'text-gray-600 bg-gray-100';
      case 'Rare': return 'text-blue-600 bg-blue-100';
      case 'Epic': return 'text-purple-600 bg-purple-100';
      case 'Legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden hover:bg-gray-50 transition-colors cursor-pointer group border border-gray-200 shadow-sm">
      <div className="relative" onClick={onClick}>
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform">
            <EyeIcon className="h-6 w-6 text-white" />
          </button>
        </div>
        
        {/* Rarity badge */}
        <div className="absolute top-2 left-2">
          <span className={`text-xs px-2 py-1 rounded ${getRarityColor(nft.rarity)}`}>
            {nft.rarity}
          </span>
        </div>
      </div>

      <div className="p-4" onClick={onClick}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-gray-900 font-semibold truncate">{nft.name}</h3>
            <p className="text-gray-600 text-sm truncate">{nft.collection}</p>
            <p className="text-gray-500 text-xs">{nft.artist}</p>
          </div>
          
          <div className="flex items-center space-x-2 ml-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLike();
              }}
              className="text-gray-600 hover:text-red-500 transition-colors"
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
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ShareIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-gray-600">Floor Price</p>
            <p className="text-gray-900 font-medium">◎{nft.floorPrice}</p>
          </div>
          <div>
            <p className="text-gray-600">Last Sale</p>
            <p className="text-green-600 font-medium">◎{nft.lastSale}</p>
          </div>
        </div>
      </div>
    </div>
  );
}