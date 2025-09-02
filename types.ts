
export enum AdPlatform {
  Meta = 'Meta',
  Instagram = 'Instagram',
}

export enum AdFormat {
  Image = 'Image',
  Video = 'Video',
  Carousel = 'Carousel',
}

export enum CloakerStatus {
  None = 'No Cloaker Detected',
  Detected = 'Cloaker Detected',
}

export interface Ad {
  id: string;
  platform: AdPlatform;
  format: AdFormat;
  headline: string;
  body: string;
  mediaUrl: string;
  likes: number;
  comments: number;
  shares: number;
  cta: string;
  cloakerStatus: CloakerStatus;
  safePageUrl: string;
  realPageUrl: string;
}

export interface FilterOptions {
  keyword: string;
  platforms: AdPlatform[];
  format: AdFormat | '';
}

export interface GeminiAnalysis {
  strategy: string;
  improvements: string[];
}
   