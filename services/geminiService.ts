
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import type { Language } from '../types';

if (!process.env.API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const createChat = (language: Language): Chat => {
  const systemInstruction = language === 'pt'
    ? 'Você é um assistente prestativo. Responda em português brasileiro.'
    : 'You are a helpful assistant. Respond in English.';

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
    },
  });
};

export const getChatResponse = async (chat: Chat, message: string): Promise<GenerateContentResponse> => {
  try {
    const response = await chat.sendMessage({ message });
    return response;
  } catch (error) {
    console.error("Error sending chat message:", error);
    throw new Error("Failed to get chat response from Gemini API.");
  }
};

export const translateText = async (text: string, targetLanguage: Language): Promise<string> => {
  const targetLangFullName = targetLanguage === 'pt' ? 'Brazilian Portuguese' : 'English';
  const prompt = `Translate the following text to ${targetLangFullName}. Only return the translated text, without any additional comments or explanations:\n\n"${text}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error translating text:", error);
    throw new Error("Failed to translate text using Gemini API.");
  }
};
