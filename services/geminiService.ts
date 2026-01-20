
import { GoogleGenAI } from "@google/genai";
import { CARS } from "../constants";

// Always use the process.env.API_KEY directly for initializing GoogleGenAI.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCarRecommendation = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is looking for a car rental. Here is the available fleet: ${JSON.stringify(CARS)}. 
      The user says: "${userInput}". 
      Recommend the best car from the list and explain why. Keep it concise and friendly.`,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my AI assistant right now. Please choose one of our reliable cars below!";
  }
};

export const getTripItinerary = async (destination: string, days: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Plan a ${days}-day road trip starting from Maharashtra, India, heading towards ${destination}. Suggest key stops, estimated driving times, and helpful driving tips for a rental car.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate itinerary at this time.";
  }
};
