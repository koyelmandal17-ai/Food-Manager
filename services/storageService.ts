import { User, UserHistory, Recipe } from '../types';

const USER_KEY = 'sfm_user';
const HISTORY_KEY = 'sfm_history';
const FAVORITES_KEY = 'sfm_favorites';

export const storageService = {
  getUser: (): User | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: User | null) => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  },
  getHistory: (): UserHistory => {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : {
      searchCount: 0,
      pastIngredients: [],
      favoriteCuisines: []
    };
  },
  updateHistory: (ingredients: string[]) => {
    const current = storageService.getHistory();
    const updated = {
      ...current,
      searchCount: current.searchCount + 1,
      pastIngredients: Array.from(new Set([...current.pastIngredients, ...ingredients])).slice(-20)
    };
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  },
  getFavorites: (): Recipe[] => {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },
  addFavorite: (recipe: Recipe) => {
    const favorites = storageService.getFavorites();
    if (!favorites.find(f => f.id === recipe.id)) {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites, recipe]));
    }
  }
};
