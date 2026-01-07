import React, { useState, useEffect } from 'react';
import { User, AppView, UserHistory } from './types';
import { storageService } from './services/storageService';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import RecipeSuggestions from './components/RecipeSuggestions';
import MealPlanning from './components/MealPlanning';
import Login from './components/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(storageService.getUser());
  const [currentView, setCurrentView] = useState<AppView>(user ? 'DASHBOARD' : 'LOGIN');
  const [history, setHistory] = useState<UserHistory>(storageService.getHistory());

  useEffect(() => {
    if (!user && currentView !== 'LOGIN') {
      setCurrentView('LOGIN');
    }
  }, [user]);

  const handleLogin = (newUser: User) => {
    storageService.setUser(newUser);
    setUser(newUser);
    setCurrentView('DASHBOARD');
    setHistory(storageService.getHistory());
  };

  const handleLogout = () => {
    storageService.setUser(null);
    setUser(null);
    setCurrentView('LOGIN');
  };

  const changeView = (view: AppView) => {
    setCurrentView(view);
    // Refresh history when going back to dashboard
    if (view === 'DASHBOARD') {
      setHistory(storageService.getHistory());
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={user} 
      currentView={currentView} 
      setView={changeView}
      onLogout={handleLogout}
    >
      <div className="pb-20 sm:pb-0">
        {currentView === 'DASHBOARD' && (
          <Dashboard 
            user={user} 
            history={history} 
            setView={changeView} 
          />
        )}
        
        {currentView === 'RECIPES' && (
          <RecipeSuggestions />
        )}

        {currentView === 'MEAL_PLAN' && (
          <MealPlanning />
        )}
      </div>
    </Layout>
  );
};

export default App;
