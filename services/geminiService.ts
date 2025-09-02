
import { GoogleGenAI, Type } from "@google/genai";
import type { Ad } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    strategy: {
      type: Type.STRING,
      description: "A brief analysis of the marketing strategy, target audience, and psychological triggers used in the ad.",
    },
    improvements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 actionable suggestions to improve the ad's performance.",
    },
  },
  required: ['strategy', 'improvements'],
};

export const analyzeAdStrategy = async (ad: Ad): Promise<any> => {
  try {
    const prompt = `
      Analyze the following advertisement and provide marketing insights.
      
      Platform: ${ad.platform}
      Ad Format: ${ad.format}
      Headline: "${ad.headline}"
      Ad Body: "${ad.body}"
      Call to Action: "${ad.cta}"

      Based on this information, provide a concise analysis of the likely marketing strategy and suggest concrete improvements.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Error analyzing ad strategy with Gemini:", error);
    throw new Error("Failed to get AI insights. Please check your API key and try again.");
  }
};

export const generateAdCopy = async (ad: Ad): Promise<string[]> => {
    try {
        const prompt = `
            Based on the following ad, generate 3 new, compelling and distinct ad headlines. Keep them short and punchy.
            
            Original Headline: "${ad.headline}"
            Original Ad Body: "${ad.body}"
            Call to Action: "${ad.cta}"

            Return only a JSON array of strings.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                },
                temperature: 0.8,
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating ad copy with Gemini:", error);
        throw new Error("Failed to generate ad copy. Please check your API key and try again.");
    }
};
   