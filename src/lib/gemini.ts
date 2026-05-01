import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. AI features may not work.");
}

const genAI = new GoogleGenAI({ apiKey: apiKey || "" });

export const guruModel = "gemini-3-flash-preview";

export const getGuruShaktiResponse = async (prompt: string, systemInstruction?: string) => {
  try {
    const response = await genAI.models.generateContent({
      model: guruModel,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are GuruShakti, an AI teacher co-pilot for CBSE schools.",
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error generating response. Please check your connectivity and API key.";
  }
};
