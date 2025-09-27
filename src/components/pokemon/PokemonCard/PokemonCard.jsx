import { useState, useEffect } from 'react';
import { fetchPokemon, getPokemonImageUrl, getTypeColor } from '../../../services/pokemonApi';
import './PokemonCard.css';

const PokemonCard = ({ pokemonId, pokemonData = null, onClick = null }) => {
  const [pokemon, setPokemon] = useState(pokemonData);
  const [loading, setLoading] = useState(!pokemonData);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!pokemonData && pokemonId) {
      loadPokemon();
    }
  }, [pokemonId, pokemonData]);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemon(pokemonId);
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    if (onClick && pokemon) {
      onClick(pokemon);
    }
  };

  if (loading) {
    return (
      <div className="pokemon-card pokemon-card--loading">
        <div className="pokemon-card__skeleton">
          <div className="pokemon-card__image-skeleton"></div>
          <div className="pokemon-card__name-skeleton"></div>
          <div className="pokemon-card__types-skeleton">
            <div className="pokemon-card__type-skeleton"></div>
            <div className="pokemon-card__type-skeleton"></div>
          </div>
          <div className="pokemon-card__stats-skeleton">
            <div className="pokemon-card__stat-skeleton"></div>
            <div className="pokemon-card__stat-skeleton"></div>
            <div className="pokemon-card__stat-skeleton"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pokemon-card pokemon-card--error">
        <div className="pokemon-card__error">
          <span>⚠️</span>
          <p>Error loading Pokemon</p>
          <button onClick={loadPokemon} className="pokemon-card__retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!pokemon) {
    return null;
  }

  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const primaryTypeColor = getTypeColor(primaryType);
  
  // Get basic stats (HP, Attack, Defense)
  const stats = pokemon.stats.reduce((acc, stat) => {
    acc[stat.stat.name] = stat.base_stat;
    return acc;
  }, {});

  return (
    <div 
      className="pokemon-card" 
      onClick={handleClick}
      style={{ '--primary-type-color': primaryTypeColor }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="pokemon-card__header">
        <span className="pokemon-card__id">#{pokemon.id.toString().padStart(3, '0')}</span>
        <div className="pokemon-card__types">
          {pokemon.types.map((typeSlot, index) => (
            <span
              key={index}
              className="pokemon-card__type"
              style={{ backgroundColor: getTypeColor(typeSlot.type.name) }}
            >
              {typeSlot.type.name}
            </span>
          ))}
        </div>
      </div>
      
      <div className="pokemon-card__image-container">
        <img
          src={getPokemonImageUrl(pokemon.id)}
          alt={pokemon.name}
          className="pokemon-card__image"
          loading="lazy"
          onError={(e) => {
            e.target.src = '/src/assets/pokemon-placeholder.png';
          }}
        />
      </div>
      
      <div className="pokemon-card__content">
        <h3 className="pokemon-card__name">
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </h3>
        
        <div className="pokemon-card__stats">
          <div className="pokemon-card__stat">
            <span className="pokemon-card__stat-label">HP</span>
            <span className="pokemon-card__stat-value">{stats.hp || 0}</span>
          </div>
          <div className="pokemon-card__stat">
            <span className="pokemon-card__stat-label">ATK</span>
            <span className="pokemon-card__stat-value">{stats.attack || 0}</span>
          </div>
          <div className="pokemon-card__stat">
            <span className="pokemon-card__stat-label">DEF</span>
            <span className="pokemon-card__stat-value">{stats.defense || 0}</span>
          </div>
        </div>
      </div>
      
      <div className="pokemon-card__glow"></div>
    </div>
  );
};

export default PokemonCard;
