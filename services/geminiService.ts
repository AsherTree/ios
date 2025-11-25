import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { Language } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateExplanation = async (topic: string, language: Language = 'zh'): Promise<string> => {
  try {
    const langInstruction = language === 'zh' ? "Respond in Chinese (Simplified)." : "Respond in English.";
    const response: GenerateContentResponse = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a Senior Java Engineer mentor. Explain the concept of "${topic}" clearly and concisely for an interview preparation context. Use markdown formatting. Focus on the "Why" and "How". ${langInstruction}`,
    });
    return response.text || "No explanation generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const generateInterviewQuestion = async (context: string, language: Language = 'zh'): Promise<string> => {
  try {
    const langInstruction = language === 'zh' ? "Respond in Chinese (Simplified)." : "Respond in English.";
    const response: GenerateContentResponse = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a strict Java Interviewer. Based on the study phase: "${context}", ask ONE challenging interview question. Do not provide the answer yet. Just the question. ${langInstruction}`,
    });
    return response.text || "Error generating question.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const evaluateAnswer = async (question: string, answer: string, language: Language = 'zh'): Promise<string> => {
  try {
    const langInstruction = language === 'zh' ? "Respond in Chinese (Simplified)." : "Respond in English.";
    const response: GenerateContentResponse = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Question: ${question}
        Candidate Answer: ${answer}
        
        Evaluate this answer. 
        1. Rate it out of 10.
        2. Point out missing key concepts.
        3. Provide the ideal "Senior Engineer" level answer.
        
        ${langInstruction}
      `,
    });
    return response.text || "Error evaluating answer.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const generateQuizQuestion = async (topic: string, language: Language = 'zh'): Promise<QuizQuestion> => {
  try {
    const langInstruction = language === 'zh' ? "Use Chinese (Simplified) for the content." : "Use English for the content.";
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create a difficult multiple-choice question to test a Senior Java Engineer on the topic: "${topic}". ${langInstruction}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
             question: { type: Type.STRING },
             options: { type: Type.ARRAY, items: { type: Type.STRING } },
             correctIndex: { type: Type.INTEGER },
             explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctIndex", "explanation"]
        }
      }
    });
    
    const text = response.text;
    if (!text) throw new Error("No quiz generated");
    return JSON.parse(text) as QuizQuestion;
  } catch (error) {
    console.error("Gemini Quiz Error:", error);
    throw error;
  }
};
