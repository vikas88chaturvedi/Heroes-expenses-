import { GoogleGenAI, Type } from "@google/genai";
import { Expense, AIAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeExpenses = async (expenses: Expense[]): Promise<AIAnalysisResult> => {
  if (expenses.length === 0) {
    return {
      summary: "No expenses recorded yet. Add some expenses to get started!",
      tips: ["Track every penny.", "Categorize consistently."],
      sentiment: "neutral"
    };
  }

  // We limit the data sent to avoid token limits on very large datasets, taking the last 50.
  const recentExpenses = expenses.slice(0, 50);
  const dataString = JSON.stringify(recentExpenses.map(e => ({
    desc: e.description,
    amt: e.amount,
    cat: e.category,
    date: e.date
  })));

  const prompt = `
    Analyze the following expense data and provide insights.
    Data: ${dataString}
    
    Return a JSON object with:
    1. 'summary': A brief paragraph analyzing spending habits and identifying the biggest spending category.
    2. 'tips': An array of 3 specific, actionable short tips to save money based on this data.
    3. 'sentiment': One of 'positive' (good habits), 'neutral', or 'negative' (high spending).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            tips: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"] }
          },
          required: ["summary", "tips", "sentiment"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIAnalysisResult;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      summary: "Unable to analyze expenses at the moment. Please check your network connection.",
      tips: ["Try again later."],
      sentiment: "neutral"
    };
  }
};