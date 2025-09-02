
import React, { useState, useCallback } from 'react';
import type { FilterOptions } from '../types';
import { AdPlatform, AdFormat } from '../types';

interface FilterPanelProps {
  onSearch: (filters: FilterOptions) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ onSearch }) => {
  const [keyword, setKeyword] = useState('');
  const [platforms, setPlatforms] = useState<AdPlatform[]>([]);
  const [format, setFormat] = useState<AdFormat | ''>('');

  const handlePlatformChange = (platform: AdPlatform) => {
    setPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ keyword, platforms, format });
  };
  
  const handleReset = () => {
    setKeyword('');
    setPlatforms([]);
    setFormat('');
    onSearch({ keyword: '', platforms: [], format: '' });
  };


  return (
    <aside className="w-full md:w-72 lg:w-80 bg-gray-800 p-6 rounded-xl self-start">
      <h2 className="text-xl font-bold mb-6 text-white">Filter Ads</h2>
      <form onSubmit={handleSearch}>
        <div className="mb-6">
          <label htmlFor="keyword" className="block text-sm font-medium text-gray-300 mb-2">Keyword</label>
          <input
            type="text"
            id="keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g., 'skincare', 'SaaS'"
            className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          />
        </div>

        <div className="mb-6">
          <h3 className="block text-sm font-medium text-gray-300 mb-2">Platform</h3>
          <div className="space-y-2">
            {(Object.values(AdPlatform)).map(p => (
              <label key={p} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.includes(p)}
                  onChange={() => handlePlatformChange(p)}
                  className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-gray-200">{p}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="block text-sm font-medium text-gray-300 mb-2">Ad Format</h3>
          <select 
            value={format} 
            onChange={e => setFormat(e.target.value as AdFormat | '')}
            className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          >
            <option value="">All Formats</option>
            {Object.values(AdFormat).map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        <div className="flex flex-col space-y-3">
          <button type="submit" className="w-full bg-cyan-500 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-400 transition duration-300">
            Search
          </button>
           <button type="button" onClick={handleReset} className="w-full bg-gray-600 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-500 transition duration-300">
            Reset
          </button>
        </div>
      </form>
    </aside>
  );
};
   