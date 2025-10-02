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
      return JSON.parse(localStorage.getItem('filters')) || { type: '', generation: '' };
    } catch {
      return { type: '', generation: '' };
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
    if (filters.generation) {
      const gen = Number(filters.generation);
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
        style={{ 
          position: 'fixed', 
          top: 20, 
          right: 20, 
          zIndex: 1000, 
          padding: '1rem 1.5rem', 
          borderRadius: '25px', 
          border: '1px solid rgba(255, 255, 255, 0.2)', 
          background: 'rgba(255, 255, 255, 0.1)', 
          backdropFilter: 'blur(20px)',
          color: 'rgba(255, 255, 255, 0.9)', 
          fontWeight: 600, 
          fontSize: '0.9rem',
          cursor: 'pointer', 
          boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 12px 40px rgba(31, 38, 135, 0.5)';
          e.target.style.background = 'rgba(255, 255, 255, 0.15)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 32px rgba(31, 38, 135, 0.37)';
          e.target.style.background = 'rgba(255, 255, 255, 0.1)';
        }}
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
