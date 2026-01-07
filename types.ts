export interface User {
  id: string;
  name: string;
  email: string;
  picture: string;
}

export interface Recipe {
  id: string;
  title: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface MealPlan {
  date: string;
  breakfast: Recipe;
  lunch: Recipe;
  dinner: Recipe;
  snack?: Recipe;
}

export interface UserHistory {
  searchCount: number;
  pastIngredients: string[];
  lastMealPlanDate?: string;
  favoriteCuisines: string[];
}

export type AppView = 'DASHBOARD' | 'RECIPES' | 'MEAL_PLAN' | 'LOGIN';
