
import React from 'react';
import type { Ad } from '../types';
import { AdPlatform, AdFormat } from '../types';
import { MetaIcon, InstagramIcon, LikeIcon, CommentIcon, ShareIcon } from './icons/SocialIcons';
import { VideoIcon } from './icons/MediaIcons';

interface AdCardProps {
  ad: Ad;
  onSelectAd: (ad: Ad) => void;
}

const PlatformIcon: React.FC<{ platform: AdPlatform }> = ({ platform }) => {
  switch (platform) {
    case AdPlatform.Meta:
      return <MetaIcon />;
    case AdPlatform.Instagram:
      return <InstagramIcon />;
    default:
      return null;
  }
};

export const AdCard: React.FC<AdCardProps> = ({ ad, onSelectAd }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 ease-in-out transform hover:-translate-y-1 flex flex-col">
      <div className="relative">
        <img src={ad.mediaUrl} alt={ad.headline} className="w-full h-48 object-cover" />
        {ad.format === AdFormat.Video && (
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <VideoIcon />
            </div>
        )}
        <div className="absolute top-3 right-3 bg-black/50 p-1.5 rounded-full">
            <PlatformIcon platform={ad.platform} />
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-md text-white truncate mb-2">{ad.headline}</h3>
        <p className="text-gray-400 text-sm flex-grow mb-4 line-clamp-2">{ad.body}</p>
        
        <div className="flex items-center justify-between text-gray-400 mb-4">
          <div className="flex items-center space-x-1">
            <LikeIcon />
            <span className="text-xs">{Intl.NumberFormat('en', { notation: 'compact' }).format(ad.likes)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <CommentIcon />
            <span className="text-xs">{Intl.NumberFormat('en', { notation: 'compact' }).format(ad.comments)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ShareIcon />
            <span className="text-xs">{Intl.NumberFormat('en', { notation: 'compact' }).format(ad.shares)}</span>
          </div>
        </div>

        <button
          onClick={() => onSelectAd(ad)}
          className="w-full mt-auto bg-gray-700 text-white font-semibold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors duration-300"
        >
          Analyze
        </button>
      </div>
    </div>
  );
};
   