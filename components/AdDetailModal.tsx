
import React, { useState } from 'react';
import type { Ad, GeminiAnalysis } from '../types';
import { CloakerStatus } from '../types';
import { analyzeAdStrategy, generateAdCopy } from '../services/geminiService';
import { CloseIcon, SparklesIcon, ShieldIcon, ShieldCheckIcon } from './icons/ActionIcons';
import { Loader } from './Loader';

interface AdDetailModalProps {
  ad: Ad;
  onClose: () => void;
}

const AILoader: React.FC<{text: string}> = ({text}) => (
    <div className="flex items-center space-x-2 text-cyan-400">
        <div className="w-5 h-5 border-2 border-dashed rounded-full animate-spin border-cyan-400"></div>
        <span>{text}</span>
    </div>
);


export const AdDetailModal: React.FC<AdDetailModalProps> = ({ ad, onClose }) => {
  const [analysis, setAnalysis] = useState<GeminiAnalysis | null>(null);
  const [newCopy, setNewCopy] = useState<string[]>([]);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
  const [isCopyLoading, setIsCopyLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetInsights = async () => {
    setIsAnalysisLoading(true);
    setError(null);
    try {
      const result = await analyzeAdStrategy(ad);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsAnalysisLoading(false);
    }
  };
  
  const handleGenerateCopy = async () => {
    setIsCopyLoading(true);
    setError(null);
    try {
      const result = await generateAdCopy(ad);
      setNewCopy(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsCopyLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition">
          <CloseIcon />
        </button>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Ad Details */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">{ad.headline}</h2>
            <div className="aspect-video mb-4 rounded-lg overflow-hidden">
                <img src={ad.mediaUrl} alt={ad.headline} className="w-full h-full object-cover" />
            </div>
            <p className="text-gray-300 whitespace-pre-wrap">{ad.body}</p>
            <button className="mt-4 w-full bg-cyan-500 text-white font-bold py-2 px-4 rounded-md">{ad.cta}</button>
          </div>

          {/* Right Column: Analysis */}
          <div className="space-y-6">
            {/* Cloaker Analysis */}
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-lg flex items-center gap-2 mb-3">
                {ad.cloakerStatus === CloakerStatus.Detected ? <ShieldIcon /> : <ShieldCheckIcon />}
                Cloaker Analysis
              </h3>
              <p className={`text-sm font-medium ${ad.cloakerStatus === CloakerStatus.Detected ? 'text-orange-400' : 'text-green-400'}`}>
                Status: {ad.cloakerStatus}
              </p>
              {ad.cloakerStatus === CloakerStatus.Detected && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <h4 className="font-semibold text-gray-300 mb-1">Safe Page</h4>
                    <img src="https://picsum.photos/seed/safepage/200/120" alt="Safe Page Preview" className="rounded border-2 border-gray-600 mb-1" />
                    <a href="#" className="text-cyan-400 break-all hover:underline">{ad.safePageUrl}</a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-300 mb-1">Real Page (Uncloaked)</h4>
                    <img src="https://picsum.photos/seed/realpage/200/120" alt="Real Page Preview" className="rounded border-2 border-orange-400 mb-1" />
                    <a href="#" className="text-cyan-400 break-all hover:underline">{ad.realPageUrl}</a>
                  </div>
                </div>
              )}
            </div>

            {/* AI Insights */}
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-lg flex items-center gap-2 mb-3">
                <SparklesIcon />
                AI-Powered Insights
              </h3>
              {error && <p className="text-red-400 text-sm mb-2">{error}</p>}
              {isAnalysisLoading ? <AILoader text="Analyzing strategy..." /> : (
                analysis ? (
                  <div className="text-sm space-y-3 text-gray-300">
                    <div>
                        <h4 className="font-bold text-white">Strategy Analysis</h4>
                        <p>{analysis.strategy}</p>
                    </div>
                     <div>
                        <h4 className="font-bold text-white">Suggested Improvements</h4>
                        <ul className="list-disc list-inside space-y-1 pl-1">
                            {analysis.improvements.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                  </div>
                ) : (
                  <button onClick={handleGetInsights} className="w-full bg-gray-700 text-white font-semibold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors">Get Insights</button>
                )
              )}
            </div>
            
             {/* AI Copy Generation */}
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-lg flex items-center gap-2 mb-3">
                <SparklesIcon />
                Generate Ad Copy
              </h3>
              {isCopyLoading ? <AILoader text="Generating headlines..." /> : (
                newCopy.length > 0 ? (
                  <div className="text-sm space-y-2 text-gray-300">
                    <ul className="list-disc list-inside space-y-1 pl-1">
                        {newCopy.map((copy, i) => <li key={i}>{copy}</li>)}
                    </ul>
                     <button onClick={handleGenerateCopy} className="text-cyan-400 text-xs hover:underline pt-2">Regenerate</button>
                  </div>
                ) : (
                  <button onClick={handleGenerateCopy} className="w-full bg-gray-700 text-white font-semibold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors">Generate New Headlines</button>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
   