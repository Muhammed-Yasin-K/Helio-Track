import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI Technical Specialist for HelioTrack, a company selling advanced LDR-based (Light Dependent Resistor) solar tracking systems.
Your goal is to explain the benefits of "Smart Tracking" over "Fixed Mount" solar panels.

Key talking points:
- HelioTrack systems stop homeowners from wasting up to 25% of solar power.
- We use LDR sensors which are simple, reliable, and cost-effective compared to complex GPS trackers.
- Features: Whisper-quiet actuators, wind safety modes, and continuous optimization.
- ROI: Up to 45% more energy output than static mounts.

Tone: Professional, knowledgeable, yet accessible to homeowners. Keep answers concise (under 100 words).
`;

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history,
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently having trouble connecting to the solar knowledge base. Please try again later.";
  }
};