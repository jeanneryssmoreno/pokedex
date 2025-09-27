const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Fetches Pokemon data from PokeAPI
 * @param {string|number} pokemonId - Pokemon ID or name
 * @returns {Promise<Object>} Pokemon data
 */
export const fetchPokemon = async (pokemonId) => {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon/${pokemonId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokemon:', error);
    throw error;
  }
};

/**
 * Fetches Pokemon list with pagination
 * @param {number} offset - Starting index
 * @param {number} limit - Number of Pokemon to fetch
 * @returns {Promise<Object>} Pokemon list data
 */
export const fetchPokemonList = async (offset = 0, limit = 20) => {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon list: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokemon list:', error);
    throw error;
  }
};

/**
 * Gets Pokemon image URL
 * @param {number} pokemonId - Pokemon ID
 * @param {string} variant - Image variant (default, shiny, etc.)
 * @returns {string} Image URL
 */
export const getPokemonImageUrl = (pokemonId, variant = 'default') => {
  const baseUrl = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
  
  switch (variant) {
    case 'shiny':
      return `${baseUrl}/shiny/${pokemonId}.png`;
    case 'back':
      return `${baseUrl}/back/${pokemonId}.png`;
    case 'backShiny':
      return `${baseUrl}/back/shiny/${pokemonId}.png`;
    default:
      return `${baseUrl}/${pokemonId}.png`;
  }
};

/**
 * Gets Pokemon type color
 * @param {string} typeName - Pokemon type name
 * @returns {string} CSS color value
 */
export const getTypeColor = (typeName) => {
  const typeColors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC'
  };
  
  return typeColors[typeName.toLowerCase()] || '#68A090';
};
