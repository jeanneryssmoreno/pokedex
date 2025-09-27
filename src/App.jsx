import { useState } from 'react'
import PokemonCard from './components/pokemon/PokemonCard'
import { usePokemonList } from './hooks/usePokemon'
import './App.css'

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const { pokemonList, loading, error } = usePokemonList(0, 12);

  const handlePokemonClick = (pokemon) => {
    setSelectedPokemon(pokemon);
    console.log('Selected Pokemon:', pokemon);
  };

  if (loading) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Pokédex App</h1>
          <p>Loading Pokémon...</p>
        </header>
        <div className="pokemon-grid">
          {Array.from({ length: 12 }).map((_, index) => (
            <PokemonCard key={index} pokemonId={index + 1} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Pokédex App</h1>
          <p className="error-message">Error: {error}</p>
        </header>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokédex App</h1>
        <p>Discover and explore Pokémon from all generations!</p>
        {selectedPokemon && (
          <div className="selected-pokemon">
            <p>Selected: <strong>{selectedPokemon.name}</strong></p>
          </div>
        )}
      </header>
      
      <main className="app-main">
        <div className="pokemon-grid">
          {pokemonList.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemonData={pokemon}
              onClick={handlePokemonClick}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App
