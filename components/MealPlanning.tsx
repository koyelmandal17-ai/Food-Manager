import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { storageService } from '../services/storageService';
import { MealPlan } from '../types';
import RecipeCard from './RecipeCard';

const MealPlanning: React.FC = () => {
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const history = storageService.getHistory();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const plan = await geminiService.generateMealPlan(history);
      setMealPlan(plan);
    } catch (error) {
      alert("Failed to generate meal plan. Try searching for recipes first to build your history.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Smart Daily Planner</h2>
          <p className="opacity-90 max-w-lg mb-6">
            We'll generate a custom 24-hour meal plan based on your past preferences and typical kitchen stock.
          </p>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-white text-orange-600 font-bold py-3 px-8 rounded-xl hover:bg-orange-50 transition-all shadow-md disabled:opacity-50"
          >
            {loading ? (
              <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
            ) : (
              <i className="fa-solid fa-bolt mr-2"></i>
            )}
            {mealPlan ? 'Regenerate Plan' : 'Generate Today\'s Plan'}
          </button>
        </div>
        <i className="fa-solid fa-calendar-check absolute right-[-20px] bottom-[-20px] text-[150px] opacity-10 rotate-12"></i>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium animate-pulse">Analyzing your food habits...</p>
        </div>
      )}

      {mealPlan && !loading && (
        <div className="space-y-10">
          <section>
            <div className="flex items-center space-x-2 mb-6 border-b border-gray-100 pb-2">
              <i className="fa-solid fa-mug-hot text-orange-500"></i>
              <h3 className="text-xl font-bold text-gray-800">Breakfast</h3>
            </div>
            <RecipeCard recipe={mealPlan.breakfast} />
          </section>

          <section>
            <div className="flex items-center space-x-2 mb-6 border-b border-gray-100 pb-2">
              <i className="fa-solid fa-sun text-orange-500"></i>
              <h3 className="text-xl font-bold text-gray-800">Lunch</h3>
            </div>
            <RecipeCard recipe={mealPlan.lunch} />
          </section>

          <section>
            <div className="flex items-center space-x-2 mb-6 border-b border-gray-100 pb-2">
              <i className="fa-solid fa-moon text-orange-500"></i>
              <h3 className="text-xl font-bold text-gray-800">Dinner</h3>
            </div>
            <RecipeCard recipe={mealPlan.dinner} />
          </section>
        </div>
      )}

      {!mealPlan && !loading && (
        <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fa-solid fa-chart-line text-gray-300 text-3xl"></i>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">No Active Plan</h3>
          <p className="text-gray-500 text-sm">Click generate to start planning your meals for today.</p>
        </div>
      )}
    </div>
  );
};

export default MealPlanning;
