import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export async function geminiResponse(message) {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: message,
    config: {
      systemInstruction: "You are a AI Assistant. Your name is Chaty.",
    },
  });
  return response.text;
}
