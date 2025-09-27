import { useState, useEffect, useCallback } from 'react';
import { fetchPokemon, fetchPokemonList } from '../services/pokemonApi';

/**
 * Custom hook for managing Pokemon data
 * @param {number|string} pokemonId - Pokemon ID or name
 * @returns {Object} Pokemon data, loading state, and error
 */
export const usePokemon = (pokemonId) => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPokemon = useCallback(async () => {
    if (!pokemonId) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemon(pokemonId);
      setPokemon(data);
    } catch (err) {
      setError(err.message);
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  }, [pokemonId]);

  useEffect(() => {
    loadPokemon();
  }, [loadPokemon]);

  const refetch = useCallback(() => {
    loadPokemon();
  }, [loadPokemon]);

  return {
    pokemon,
    loading,
    error,
    refetch
  };
};

/**
 * Custom hook for managing Pokemon list data
 * @param {number} offset - Starting index for pagination
 * @param {number} limit - Number of Pokemon to fetch
 * @returns {Object} Pokemon list data, loading state, and error
 */
export const usePokemonList = (offset = 0, limit = 20) => {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const loadPokemonList = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemonList(offset, limit);
      
      // Extract Pokemon data from results
      const pokemonData = await Promise.all(
        data.results.map(async (pokemon) => {
          const details = await fetchPokemon(pokemon.name);
          return details;
        })
      );
      
      setPokemonList(pokemonData);
      setHasMore(data.next !== null);
    } catch (err) {
      setError(err.message);
      setPokemonList([]);
    } finally {
      setLoading(false);
    }
  }, [offset, limit]);

  useEffect(() => {
    loadPokemonList();
  }, [loadPokemonList]);

  const refetch = useCallback(() => {
    loadPokemonList();
  }, [loadPokemonList]);

  return {
    pokemonList,
    loading,
    error,
    hasMore,
    refetch
  };
};
