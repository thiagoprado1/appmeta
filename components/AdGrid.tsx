
import React from 'react';
import { AdCard } from './AdCard';
import type { Ad } from '../types';

interface AdGridProps {
  ads: Ad[];
  onSelectAd: (ad: Ad) => void;
}

export const AdGrid: React.FC<AdGridProps> = ({ ads, onSelectAd }) => {
    if (ads.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-96 bg-gray-800 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-300">No Ads Found</h3>
                <p className="text-gray-400 mt-1">Try adjusting your search filters.</p>
            </div>
        )
    }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {ads.map(ad => (
        <AdCard key={ad.id} ad={ad} onSelectAd={onSelectAd} />
      ))}
    </div>
  );
};
   