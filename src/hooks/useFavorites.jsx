// Hook para manejar favoritos de Pokémon
// Almacena los IDs de los Pokémon favoritos en localStorage
import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'pokedex_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => favorites.includes(id);

  const addFavorite = (id) => {
    if (!favorites.includes(id)) {
      setFavorites([...favorites, id]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(favId => favId !== id));
  };

  const toggleFavorite = (id) => {
    isFavorite(id) ? removeFavorite(id) : addFavorite(id);
  };

  return { favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite };
}
