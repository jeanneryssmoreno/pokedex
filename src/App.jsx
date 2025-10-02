import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import PokemonCard from './components/pokemon/PokemonCard';
import PokemonDetail from './components/pokemon/PokemonDetail';
import { usePokemonList } from './hooks/usePokemon';
import SearchBar from './components/common/SearchBar';
import FilterPanel from './components/common/FilterPanel';
import { useFavorites } from './hooks/useFavorites';
import './App.css';


function HomePage() {
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [search, setSearch] = useState(() => localStorage.getItem('search') || '');
  const [filters, setFilters] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('filters')) || { type: '', generation: '', showFavorites: false };
    } catch {
      return { type: '', generation: '', showFavorites: false };
    }
  });
  const { pokemonList, loading, error } = usePokemonList(0, 151); // Puedes ajustar el límite
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  // Sugerencias para autocompletado
  const suggestions = pokemonList.map(p => `${p.name}`);

  useEffect(() => {
    localStorage.setItem('search', search);
  }, [search]);
  useEffect(() => {
    localStorage.setItem('filters', JSON.stringify(filters));
  }, [filters]);

  const handlePokemonClick = (pokemon) => {
    setSelectedPokemon(pokemon);
    navigate(`/pokemon/${pokemon.id}`);
  };

  // Filtrado por búsqueda y filtros
  const filteredList = pokemonList.filter((pokemon) => {
    // Filtro por nombre o número
    const matchesSearch =
      !search ||
      pokemon.name.toLowerCase().includes(search.toLowerCase()) ||
      pokemon.id.toString() === search;
    // Filtro por tipo
    const matchesType =
      !filters.type || pokemon.types.some(t => t.type.name === filters.type);
    // Filtro por generación (ejemplo: Gen 1 = id 1-151, Gen 2 = 152-251, etc.)
    let matchesGen = true;
    if (filters.generation && filters.generation !== '') {
      const gen = parseInt(filters.generation, 10);
      const genRanges = {
        1: [1, 151], 2: [152, 251], 3: [252, 386], 4: [387, 493],
        5: [494, 649], 6: [650, 721], 7: [722, 809], 8: [810, 905], 9: [906, 1025]
      };
      const [min, max] = genRanges[gen] || [1, 151];
      matchesGen = pokemon.id >= min && pokemon.id <= max;
    }
    // Filtro por favoritos
    const matchesFavorite = !filters.showFavorites || favorites.includes(pokemon.id);
    return matchesSearch && matchesType && matchesGen && matchesFavorite;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokédex App</h1>
        <p>Busca y filtra Pokémon por nombre, número, tipo o generación.</p>
        <SearchBar
          suggestions={suggestions}
          value={search}
          onChange={setSearch}
          onSearch={setSearch}
        />
        <FilterPanel filters={filters} onChange={setFilters} />
        {selectedPokemon && (
          <div className="selected-pokemon">
            <p>Seleccionado: <strong>{selectedPokemon.name}</strong></p>
          </div>
        )}
      </header>
      <main className="app-main">
        {loading ? (
          <div className="pokemon-grid">
            {Array.from({ length: 12 }).map((_, index) => (
              <PokemonCard key={index} pokemonId={index + 1} />
            ))}
          </div>
        ) : error ? (
          <p className="error-message">Error: {error}</p>
        ) : filteredList.length === 0 ? (
          <div className="no-results">No se encontraron Pokémon con los criterios seleccionados.</div>
        ) : (
          <div className="pokemon-grid">
            {filteredList.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemonData={pokemon}
                onClick={handlePokemonClick}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function App() {
  // Tema claro/oscuro
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div className={`theme-${theme}`}>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Cambiar tema"
        style={{position:'fixed',top:16,right:16,zIndex:1000,padding:'0.5rem 1rem',borderRadius:'20px',border:'none',background:'#e2e8f0',color:'#1e293b',fontWeight:600,cursor:'pointer',boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}
      >
        {theme === 'light' ? '🌙 Modo Oscuro' : '☀️ Modo Claro'}
      </button>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
