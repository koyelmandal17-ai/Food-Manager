import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { Recipe, MealPlan, UserHistory } from '../types';

const getAIClient = () => {
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY;
  return new GoogleGenerativeAI(apiKey);
};

export const geminiService = {
  getRecipeSuggestions: async (ingredients: string[]): Promise<Recipe[]> => {
    const ai = getAIClient();
    const model = ai.getGenerativeModel({ model: 'gemini-3-flash-preview' });
    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [{ text: `Suggest 3 detailed recipes that can be made primarily using these ingredients: ${ingredients.join(', ')}. Try to minimize extra ingredients needed.` }]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              id: { type: SchemaType.STRING },
              title: { type: SchemaType.STRING },
              ingredients: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
              instructions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
              prepTime: { type: SchemaType.STRING },
              difficulty: { type: SchemaType.STRING, description: "Easy, Medium, or Hard" }
            },
            required: ["id", "title", "ingredients", "instructions", "prepTime", "difficulty"]
          }
        }
      }
    });

    try {
      const text = result.response.text();
      return JSON.parse(text || '[]');
    } catch (e) {
      console.error("Failed to parse recipes", e);
      return [];
    }
  },

  generateMealPlan: async (history: UserHistory): Promise<MealPlan> => {
    const ai = getAIClient();
    const prompt = `Based on the user's past ingredients used (${history.pastIngredients.join(', ')}) and overall history, generate a healthy meal plan for today. Include Breakfast, Lunch, and Dinner.`;
    const model = ai.getGenerativeModel({ model: 'gemini-3-flash-preview' });
    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            date: { type: SchemaType.STRING },
            breakfast: {
              type: SchemaType.OBJECT,
              properties: {
                id: { type: SchemaType.STRING },
                title: { type: SchemaType.STRING },
                ingredients: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                instructions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                prepTime: { type: SchemaType.STRING },
                difficulty: { type: SchemaType.STRING }
              }
            },
            lunch: {
              type: SchemaType.OBJECT,
              properties: {
                id: { type: SchemaType.STRING },
                title: { type: SchemaType.STRING },
                ingredients: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                instructions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                prepTime: { type: SchemaType.STRING },
                difficulty: { type: SchemaType.STRING }
              }
            },
            dinner: {
              type: SchemaType.OBJECT,
              properties: {
                id: { type: SchemaType.STRING },
                title: { type: SchemaType.STRING },
                ingredients: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                instructions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                prepTime: { type: SchemaType.STRING },
                difficulty: { type: SchemaType.STRING }
              }
            }
          }
        }
      }
    });

    try {
      const text = result.response.text();
      return JSON.parse(text || '{}');
    } catch (e) {
      console.error("Failed to parse meal plan", e);
      throw new Error("Could not generate meal plan");
    }
  }
};
