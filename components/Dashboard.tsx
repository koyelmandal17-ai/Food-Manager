import React from 'react';
import { AppView, User, UserHistory } from '../types';

interface DashboardProps {
  user: User;
  history: UserHistory;
  setView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, history, setView }) => {
  return (
    <div className="space-y-10 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-3xl font-extrabold text-gray-900">Welcome back, {user.name.split(' ')[0]}!</h2>
        <p className="text-gray-500">How can we help you save time in the kitchen today?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button 
          onClick={() => setView('RECIPES')}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all group"
        >
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
            <i className="fa-solid fa-wand-magic-sparkles text-2xl text-orange-500 group-hover:text-white"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Recipe Suggestions</h3>
          <p className="text-gray-500 text-sm">Turn your leftovers into gourmet meals with AI-powered recipes.</p>
        </button>

        <button 
          onClick={() => setView('MEAL_PLAN')}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all group"
        >
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
            <i className="fa-solid fa-calendar-day text-2xl text-blue-500 group-hover:text-white"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Meal Planning</h3>
          <p className="text-gray-500 text-sm">A personalized daily schedule based on your historical food habits.</p>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
          <i className="fa-solid fa-chart-simple mr-2 text-orange-500"></i>
          Your Statistics
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div>
            <p className="text-3xl font-bold text-gray-900">{history.searchCount}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Searches</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">{history.pastIngredients.length}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Known Stock</p>
          </div>
          <div className="col-span-2">
            <div className="flex flex-wrap gap-2 mt-2">
              {history.pastIngredients.slice(0, 5).map((ing, i) => (
                <span key={i} className="px-2 py-1 bg-gray-50 text-gray-500 text-[10px] rounded uppercase font-bold border border-gray-100">
                  {ing}
                </span>
              ))}
              {history.pastIngredients.length > 5 && (
                <span className="text-xs text-gray-400">+{history.pastIngredients.length - 5} more</span>
              )}
              {history.pastIngredients.length === 0 && (
                <span className="text-xs text-gray-400 italic font-normal">No history yet</span>
              )}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-2">Top Ingredients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
