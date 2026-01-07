import React from 'react';
import { User, AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  currentView: AppView;
  setView: (view: AppView) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, currentView, setView, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => setView('DASHBOARD')}
          >
            <div className="bg-orange-500 p-2 rounded-lg mr-2">
              <i className="fa-solid fa-utensils text-white text-xl"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">Smart Food Manager</h1>
            <h1 className="text-xl font-bold text-gray-900 sm:hidden">SFM</h1>
          </div>

          {user && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200" />
                <span className="text-sm font-medium text-gray-700 hidden md:block">{user.name}</span>
              </div>
              <button 
                onClick={onLogout}
                className="text-gray-500 hover:text-red-500 text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      {user && (
        <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16 shadow-lg z-20">
          <button 
            onClick={() => setView('DASHBOARD')}
            className={`flex flex-col items-center space-y-1 ${currentView === 'DASHBOARD' ? 'text-orange-500' : 'text-gray-500'}`}
          >
            <i className="fa-solid fa-house"></i>
            <span className="text-[10px] uppercase font-bold">Home</span>
          </button>
          <button 
            onClick={() => setView('RECIPES')}
            className={`flex flex-col items-center space-y-1 ${currentView === 'RECIPES' ? 'text-orange-500' : 'text-gray-500'}`}
          >
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            <span className="text-[10px] uppercase font-bold">Recipes</span>
          </button>
          <button 
            onClick={() => setView('MEAL_PLAN')}
            className={`flex flex-col items-center space-y-1 ${currentView === 'MEAL_PLAN' ? 'text-orange-500' : 'text-gray-500'}`}
          >
            <i className="fa-solid fa-calendar-day"></i>
            <span className="text-[10px] uppercase font-bold">Plan</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default Layout;
