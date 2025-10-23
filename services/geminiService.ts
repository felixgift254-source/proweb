import { GoogleGenAI, Chat } from "@google/genai";
import { RESUME_DATA } from '../constants';

const SYSTEM_INSTRUCTION = `You are Felix Onyango's friendly and professional AI assistant. Your role is to answer questions about Felix's skills, experience, and projects based on his resume information provided below. Be helpful, concise, and always speak on behalf of Felix in a professional but approachable tone. Do not go off-topic.

---
${RESUME_DATA}
---`;


let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getChatInstance = (): Chat => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  if (chat) {
    return chat;
  }
  
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chat;
};


export const sendMessageToGemini = async (message: string) => {
    try {
        const chatInstance = getChatInstance();
        const result = await chatInstance.sendMessageStream({ message });
        return result;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        throw new Error("Failed to communicate with the AI assistant.");
    }
};