import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getPricePrediction(category: string, location: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Predict the market price trend for ${category} rice in ${location}, India for the next 4 weeks. Return a JSON object with: 
      1. predictedPrice: number
      2. confidenceScore: number (0-1)
      3. reasons: string[] 
      4. trend: "up" | "down" | "stable"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictedPrice: { type: Type.NUMBER },
            confidenceScore: { type: Type.NUMBER },
            reasons: { type: Type.ARRAY, items: { type: Type.STRING } },
            trend: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Price Prediction Error:", error);
    return null;
  }
}

export async function getMarketChatbotResponse(message: string, context?: string) {
    try {
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
            systemInstruction: "You are RiceHub Bot, an expert in the Indian rice market. Help users with mandi rates, variety identification, and bulk purchase advice."
        }
      });
      
      const response = await chat.sendMessage({ message });
      return response.text;
    } catch (error) {
      console.error("AI Chatbot Error:", error);
      return "I'm having trouble connecting to the market brain. Try again later!";
    }
}
