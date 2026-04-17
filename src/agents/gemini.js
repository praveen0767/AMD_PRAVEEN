import { GoogleGenAI } from '@google/genai';
import { config } from '../config/index.js';
import { logger } from '../utils/logger.js';

let aiClient = null;

try {
    if (config.gemini.apiKey) {
        aiClient = new GoogleGenAI({ apiKey: config.gemini.apiKey });
    } else {
        logger.warn('GENAI API Key not provided. Will use mock Gemini responses for demo.');
    }
} catch (error) {
    logger.error('Failed to initialize GoogleGenAI', { message: error.message });
}

/**
 * Wrapper for Gemini 3 Flash to process intents or generate JSON.
 */
export const geminiService = {
    async generateJSON(prompt, systemInstruction) {
        logger.info('Calling Gemini 3 Flash for JSON Generation');
        if (!aiClient) {
            // Mock logic for demo purposes if no key is provided
            if (prompt.toLowerCase().includes('headphones') || prompt.toLowerCase().includes('shoes')) {
                return { intent: 'shopping', category: prompt.includes('shoes') ? 'footwear' : 'electronics' };
            }
            if (prompt.toLowerCase().includes('demand') || prompt.toLowerCase().includes('predict')) {
                return { intent: 'retail_ops', action: 'demand_prediction' };
            }
            return { intent: 'unknown' };
        }

        try {
            const response = await aiClient.models.generateContent({
                model: 'gemini-2.5-flash', // Using latest available in SDK matching Flash tier capabilities
                contents: prompt,
                config: {
                    systemInstruction,
                    responseMimeType: 'application/json',
                    temperature: 0.2,
                }
            });
            return JSON.parse(response.text);
        } catch (error) {
            logger.error('Gemini API Error', error);
            throw error;
        }
    }
};
