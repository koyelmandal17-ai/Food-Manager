import { GoogleGenAI , Type} from "@google/genai";
import { Recipe, MealPlan, UserHistory } from '../types';

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY
 });
};

export const geminiService = {
  getRecipeSuggestions: async (ingredients: string[]): Promise<Recipe[]> => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest 3 detailed recipes that can be made primarily using these ingredients: ${ingredients.join(', ')}. Try to minimize extra ingredients needed.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
              instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
              prepTime: { type: Type.STRING },
              difficulty: { type: Type.STRING, description: "Easy, Medium, or Hard" }
            },
            required: ["id", "title", "ingredients", "instructions", "prepTime", "difficulty"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '[]');
    } catch (e) {
      console.error("Failed to parse recipes", e);
      return [];
    }
  },

  generateMealPlan: async (history: UserHistory): Promise<MealPlan> => {
    const ai = getAIClient();
    const prompt = `Based on the user's past ingredients used (${history.pastIngredients.join(', ')}) and overall history, generate a healthy meal plan for today. Include Breakfast, Lunch, and Dinner.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING },
            breakfast: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
                prepTime: { type: Type.STRING },
                difficulty: { type: Type.STRING }
              }
            },
            lunch: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
                prepTime: { type: Type.STRING },
                difficulty: { type: Type.STRING }
              }
            },
            dinner: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
                prepTime: { type: Type.STRING },
                difficulty: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '{}');
    } catch (e) {
      console.error("Failed to parse meal plan", e);
      throw new Error("Could not generate meal plan");
    }
  }
};
