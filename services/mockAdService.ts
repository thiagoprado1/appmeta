
import type { Ad } from '../types';
import { AdPlatform, AdFormat, CloakerStatus } from '../types';

const headlines = [
  "Unlock Your Potential. The Future is Now.",
  "Tired of Slow WiFi? Get Blazing Fast Internet.",
  "The Ultimate Skincare Routine You've Been Waiting For.",
  "Master a New Skill in Just 30 Days. Guaranteed.",
  "Limited Edition Sneakers Drop. Don't Miss Out.",
  "Your Dream Vacation is Just a Click Away.",
  "The Perfect Gift for Any Occasion.",
  "Revolutionize Your Workflow with Our New App.",
  "Cozy, Stylish, and Sustainable. The Perfect Sweater.",
  "Financial Freedom Starts Here. Invest Today."
];

const bodies = [
  "Join thousands of satisfied customers who have transformed their lives. Our platform offers cutting-edge tools and resources to help you succeed. Sign up now for a free trial!",
  "Stop buffering and start streaming. Upgrade your home network with our next-gen router and experience seamless connectivity for all your devices. Order now and get 50% off.",
  "Achieve flawless skin with our new line of organic products. Formulated by dermatologists, it's gentle, effective, and perfect for all skin types. Discover your glow.",
  "Whether it's coding, design, or marketing, our online courses are designed to make you an expert. Learn from industry leaders at your own pace. Enroll today!",
  "Exclusive design, premium materials. This limited release won't last long. Be the first to own a pair. Shop the collection now before it's gone forever.",
  "Explore breathtaking destinations without breaking the bank. We offer all-inclusive packages to the world's most beautiful places. Book your adventure.",
  "Finding the right gift can be hard, but we've made it easy. Our curated boxes are filled with high-quality items they're sure to love. Shop now!",
  "Boost your productivity by 200%. Our intuitive software helps you manage tasks, collaborate with your team, and stay organized. Try it free for 14 days.",
  "Made from 100% recycled materials, our new collection is as good for the planet as it is for your wardrobe. Stay warm and look great. Shop sustainable fashion.",
  "Don't just save money, make it grow. Our investment platform provides you with the tools and insights you need to build long-term wealth. Open an account in minutes."
];

const ctas = ["Learn More", "Shop Now", "Sign Up", "Get Offer", "Download Now", "Book Now"];

const randomElement = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomNumber = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateMockAds = (count: number): Ad[] => {
  const ads: Ad[] = [];
  for (let i = 0; i < count; i++) {
    const isCloaked = Math.random() > 0.6;
    const format = randomElement([AdFormat.Image, AdFormat.Video, AdFormat.Carousel]);
    ads.push({
      id: `ad_${i + 1}`,
      platform: randomElement([AdPlatform.Meta, AdPlatform.Instagram]),
      format: format,
      headline: randomElement(headlines),
      body: randomElement(bodies),
      mediaUrl: format === AdFormat.Video ? `https://picsum.photos/seed/${i+1}v/400/500` : `https://picsum.photos/seed/${i+1}/400/300`,
      likes: randomNumber(100, 15000),
      comments: randomNumber(10, 800),
      shares: randomNumber(5, 500),
      cta: randomElement(ctas),
      cloakerStatus: isCloaked ? CloakerStatus.Detected : CloakerStatus.None,
      safePageUrl: 'https://safedomain.com/p/generic-product',
      realPageUrl: 'https://aggressivelander.net/vsl/special-offer',
    });
  }
  return ads;
};
   