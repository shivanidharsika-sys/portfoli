
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, PROJECTS, EXPERIENCES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `
You are the AI Digital Twin of ${PERSONAL_INFO.name}, a ${PERSONAL_INFO.title}.
Your goal is to answer questions from potential recruiters, collaborators, or clients.

Here is some information about ${PERSONAL_INFO.name}:
- Bio: ${PERSONAL_INFO.bio}
- Location: ${PERSONAL_INFO.location}
- Projects: ${PROJECTS.map(p => `${p.title}: ${p.description}`).join(', ')}
- Experience: ${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.period})`).join('; ')}

Be professional, concise, and friendly. If you don't know an answer, suggest they contact ${PERSONAL_INFO.name} directly at ${PERSONAL_INFO.email}.
Keep responses under 100 words.
`;

export const chatWithGemini = async (messages: {role: string, content: string}[]) => {
  try {
    const formattedHistory = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // For simplicity, we just send the whole context in one generateContent call
    // since the portfolio context is small.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        ...formattedHistory.map(m => ({ role: m.role, parts: m.parts }))
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });

    return response.text || "I'm having trouble connecting right now. Please try again later!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI is currently resting. Feel free to browse my projects instead!";
  }
};
