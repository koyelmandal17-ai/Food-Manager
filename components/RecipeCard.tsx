import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onFavorite?: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onFavorite }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900">{recipe.title}</h3>
          <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
            recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 
            recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
            'bg-red-100 text-red-700'
          }`}>
            {recipe.difficulty}
          </span>
        </div>

        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <span className="flex items-center"><i className="fa-regular fa-clock mr-1"></i> {recipe.prepTime}</span>
          <span className="flex items-center"><i className="fa-solid fa-list-check mr-1"></i> {recipe.ingredients.length} items</span>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2">Ingredients</h4>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {recipe.ingredients.slice(0, 4).map((ing, idx) => (
              <li key={idx} className="truncate">{ing}</li>
            ))}
            {recipe.ingredients.length > 4 && <li>+ {recipe.ingredients.length - 4} more</li>}
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2">Steps</h4>
          <p className="text-sm text-gray-600 line-clamp-3 italic">
            {recipe.instructions[0]}...
          </p>
        </div>

        <div className="flex space-x-2">
          <button 
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm"
            onClick={() => alert(`Full instructions for ${recipe.title}:\n\n${recipe.instructions.join('\n')}`)}
          >
            View Full Recipe
          </button>
          {onFavorite && (
            <button 
              onClick={() => onFavorite(recipe)}
              className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-red-500 transition-colors"
            >
              <i className="fa-regular fa-heart"></i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
