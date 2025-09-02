
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { FilterPanel } from './components/FilterPanel';
import { AdGrid } from './components/AdGrid';
import { AdDetailModal } from './components/AdDetailModal';
import { fetchAds } from './services/metaAdService';
import type { Ad, FilterOptions } from './types';
import { Loader } from './components/Loader';

const App: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (filters: FilterOptions) => {
    setIsLoading(true);
    setError(null);
    try {
      const results = await fetchAds(filters);
      setAds(results);
    } catch (err) {
      setError("Failed to fetch ads. Please try again later.");
      console.error(err);
      setAds([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial fetch on component mount
    handleSearch({ keyword: '', platforms: [], format: '' });
  }, [handleSearch]);


  const handleSelectAd = (ad: Ad) => {
    setSelectedAd(ad);
  };

  const handleCloseModal = () => {
    setSelectedAd(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="flex flex-col md:flex-row p-4 md:p-8 gap-8">
        <FilterPanel onSearch={handleSearch} />
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center items-center h-96">
              <Loader />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-96 bg-gray-800 rounded-xl text-center p-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-200">Something Went Wrong</h3>
                <p className="text-gray-400 mt-1">{error}</p>
            </div>
          ) : (
            <AdGrid ads={ads} onSelectAd={handleSelectAd} />
          )}
        </div>
      </main>
      {selectedAd && <AdDetailModal ad={selectedAd} onClose={handleCloseModal} />}
    </div>
  );
};

export default App;
