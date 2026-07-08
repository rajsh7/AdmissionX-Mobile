import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import api from '../services/api';

interface College {
  id: string;
  name: string;
  location: string;
  rating: string;
  reviewsCount: string;
  fees: string;
  placement: string;
  image: string;
  logo: string;
}

interface FavoritesContextType {
  favorites: Record<string, boolean>;
  toggleFavorite: (id: string) => Promise<void>;
  savedColleges: College[];
  loading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [savedColleges, setSavedColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);

  // Load favorites from SecureStore on mount
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const stored = await SecureStore.getItemAsync('adx_favorites');
        if (stored) {
          const parsed = JSON.parse(stored);
          setFavorites(parsed);
        }
      } catch (err) {
        console.error('Failed to load favorites:', err);
      }
    };
    loadFavorites();
  }, []);

  // Fetch full college details for favorited IDs
  useEffect(() => {
    const fetchSavedColleges = async () => {
      const activeIds = Object.keys(favorites).filter(id => favorites[id]);
      if (activeIds.length === 0) {
        setSavedColleges([]);
        return;
      }
      
      setLoading(true);
      try {
        // Query the colleges API with batch ids
        const res = await api.get(`/colleges?ids=${activeIds.join(',')}`);
        if (res.data && Array.isArray(res.data)) {
          setSavedColleges(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch saved colleges details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedColleges();
  }, [favorites]);

  const toggleFavorite = async (id: string) => {
    const updated = {
      ...favorites,
      [id]: !favorites[id]
    };
    // Clean up key if unfavorited to save space
    if (!updated[id]) {
      delete updated[id];
    }
    setFavorites(updated);
    try {
      await SecureStore.setItemAsync('adx_favorites', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to save favorites:', err);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, savedColleges, loading }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
