
import type { Ad, FilterOptions } from '../types';
import { generateMockAds } from './mockAdService';

// Generate a larger pool of ads once to simulate a real database/API source.
// In a real application, you wouldn't generate this here, but fetch from your backend.
const allMockAds = generateMockAds(100);

/**
 * Simulates fetching ads from the Meta Ads Library API via a backend.
 * This function mimics network latency and filters the data based on user input,
 * just as a real API backend would.
 * 
 * @param filters - The filter options selected by the user.
 * @returns A promise that resolves to an array of ads.
 */
export const fetchAds = (filters: FilterOptions): Promise<Ad[]> => {
  console.log("Simulating API fetch with filters:", filters);

  return new Promise((resolve, reject) => {
    // Simulate network latency
    setTimeout(() => {
      try {
        let results = [...allMockAds];

        // Filter by keyword
        if (filters.keyword) {
          const keywordLower = filters.keyword.toLowerCase();
          results = results.filter(ad =>
            ad.headline.toLowerCase().includes(keywordLower) ||
            ad.body.toLowerCase().includes(keywordLower)
          );
        }

        // Filter by platform
        if (filters.platforms.length > 0) {
          results = results.filter(ad => filters.platforms.includes(ad.platform));
        }

        // Filter by ad format
        if (filters.format) {
          results = results.filter(ad => ad.format === filters.format);
        }
        
        resolve(results);

      } catch (error) {
        console.error("Error in simulated API:", error);
        reject(new Error("Failed to process ad data."));
      }
    }, 800 + Math.random() * 500); // Add some delay to mimic a real network request
  });
};
