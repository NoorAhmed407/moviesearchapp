import React, { createContext, useContext, useCallback, useEffect, useState, useMemo } from "react";
import type { Favorites, MovieItem } from "../utils/types";
import { toast } from "react-toastify";

interface FavoritesContextType {
  favorites: Favorites;
  addToFavorites: (movie: MovieItem) => void;
  removeFromFavorites: (imdbID: string) => void;
  isFavorite: (imdbID: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const FAVORITES_STORAGE_KEY = 'favoriteMovies';

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Favorites>({});

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
    }
  }, []);

  const addToFavorites = useCallback((movie: MovieItem): void => {
    try {
      setFavorites(prev => {
        if (movie?.imdbID in prev) {
          toast.info('Movie already in favorites');
          return prev;
        }
        const updated = { ...prev, [movie.imdbID]: movie };
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    } catch (error) {
      toast.error('Failed to save favorites. Please check your browser settings.');
      console.error('LocalStorage error:', error);
    }
  }, []);

  const removeFromFavorites = useCallback((imdbID: string): void => {
    try {
      setFavorites(prev => {
        if (!(imdbID in prev)) {
          toast.info('Movie not found in favorites');
          return prev;
        }
        const updated = { ...prev };
        delete updated[imdbID];
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    } catch (error) {
      toast.error('Failed to remove favorite. Please check your browser settings.');
      console.error('LocalStorage error:', error);
    }
  }, []);

  const isFavorite = useCallback((imdbID: string): boolean => {
    return imdbID in favorites;
  }, [favorites]);

  const contextValue = useMemo(
    () => ({
      favorites,
      addToFavorites,
      removeFromFavorites,
      isFavorite,
    }),
    [favorites, addToFavorites, removeFromFavorites, isFavorite]
  );

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

