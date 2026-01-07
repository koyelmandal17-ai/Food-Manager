import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';

const RecipeSuggestions: React.FC = () => {
  const [input, setInput] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const ingredients = input.split(',').map(i => i.trim());
      const suggestions = await geminiService.getRecipeSuggestions(ingredients);
      setRecipes(suggestions);
      storageService.updateHistory(ingredients);
    } catch (error) {
      console.error(error);
      alert("Failed to get recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = (recipe: Recipe) => {
    storageService.addFavorite(recipe);
    alert(`${recipe.title} added to favorites!`);
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">What's in your fridge?</h2>
        <p className="text-gray-500 mb-6 text-sm md:text-base">
          Enter the ingredients you have left over, separated by commas (e.g., chicken, spinach, heavy cream).
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Eggs, tomatoes, bread..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md flex items-center justify-center"
          >
            {loading ? (
              <i className="fa-solid fa-circle-notch fa-spin"></i>
            ) : (
              <>
                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                Get Recipes
              </>
            )}
          </button>
        </form>
      </div>

      {recipes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              onFavorite={handleFavorite}
            />
          ))}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium animate-pulse">Our AI chefs are working their magic...</p>
        </div>
      )}
      
      {!loading && recipes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 opacity-40">
          <i className="fa-solid fa-utensils text-6xl mb-4 text-gray-300"></i>
          <p className="text-gray-500">Start by entering your ingredients above</p>
        </div>
      )}
    </div>
  );
};

export default RecipeSuggestions;
