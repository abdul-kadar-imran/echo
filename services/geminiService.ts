
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  processAudio: async (audioBase64: string, mimeType: string): Promise<{ text: string; detectedLanguage: string }> => {
    const model = 'gemini-3-flash-preview';
    
    const prompt = `
      Listen to this audio. It may be in Tamil or English. 
      
      RULES:
      1. Transcribe the audio precisely.
      2. If the audio is in Tamil, translate it into clear, grammatically correct, professional English.
      3. If the audio is already in English, provide the transcription.
      4. CRITICAL: If the audio is silent, contains only background noise, or no clear speech is detected, set the "text" field to exactly an empty string "". 
      5. DO NOT hallucinate or guess if there is no clear voice.
      
      Respond ONLY with a JSON object in the following format:
      {
        "text": "The translated or transcribed English text (or empty string if no speech)",
        "detectedLanguage": "Tamil" | "English" | "None"
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: audioBase64
                }
              }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = JSON.parse(response.text || '{}');
      return {
        text: result.text || '',
        detectedLanguage: result.detectedLanguage || 'Unknown'
      };
    } catch (error) {
      console.error('Gemini processing error:', error);
      throw new Error('Failed to process audio with AI. Please try again.');
    }
  }
};
