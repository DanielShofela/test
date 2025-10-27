
import { GoogleGenAI } from "@google/genai";

class GeminiService {
    private ai: GoogleGenAI | null = null;

    constructor() {
        if (process.env.API_KEY) {
            this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        } else {
            console.error("API_KEY environment variable not set.");
        }
    }

    async generateBookDescription(title: string, author: string): Promise<string> {
        if (!this.ai) {
            return "Gemini API not initialized. Please check your API key.";
        }
        
        const prompt = `Generate a compelling and concise book description (around 100-150 words) for a book titled "${title}" by ${author}. The description should be engaging for potential readers browsing a library catalog. Do not include any introductory phrases like "Here is a description:". Just provide the description itself.`;
        
        try {
            const response = await this.ai.models.generateContent({
              model: 'gemini-2.5-flash',
              contents: prompt,
            });
            return response.text.trim();
        } catch (error) {
            console.error("Error generating book description:", error);
            return "Could not generate a description at this time.";
        }
    }
}

export const geminiService = new GeminiService();
