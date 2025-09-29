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

  // Gradientes suaves por tipo
  const typeGradients = {
    normal: 'linear-gradient(135deg, #A8A77A 0%, #f8fafc 100%)',
    fire: 'linear-gradient(135deg, #FF6F3C 0%, #FFD6B0 100%)',
    water: 'linear-gradient(135deg, #4D91FF 0%, #B0E0FF 100%)',
    electric: 'linear-gradient(135deg, #FFD600 0%, #FFFACD 100%)',
    grass: 'linear-gradient(135deg, #63D471 0%, #BFFFC7 100%)',
    ice: 'linear-gradient(135deg, #6DD6FF 0%, #E0F7FA 100%)',
    fighting: 'linear-gradient(135deg, #E03A3E 0%, #F7B6B6 100%)',
    poison: 'linear-gradient(135deg, #B567CE 0%, #E9D6F7 100%)',
    ground: 'linear-gradient(135deg, #DDBB65 0%, #F7E9B6 100%)',
    flying: 'linear-gradient(135deg, #89AAE3 0%, #E3F0FF 100%)',
    psychic: 'linear-gradient(135deg, #FF6F91 0%, #FFD6E0 100%)',
    bug: 'linear-gradient(135deg, #A6B91A 0%, #F6FFB0 100%)',
    rock: 'linear-gradient(135deg, #B6A136 0%, #F7F1B6 100%)',
    ghost: 'linear-gradient(135deg, #735797 0%, #E0D6F7 100%)',
    dragon: 'linear-gradient(135deg, #6F35FC 0%, #B6B6F7 100%)',
    dark: 'linear-gradient(135deg, #705746 0%, #D6C7B0 100%)',
    steel: 'linear-gradient(135deg, #B7B7CE 0%, #E0E0F7 100%)',
    fairy: 'linear-gradient(135deg, #F7B6F7 0%, #FFF0FA 100%)',
  };
  const cardBg = typeGradients[primaryType] || typeGradients['normal'];

  // Get basic stats (HP, Attack, Defense)
  const stats = pokemon.stats.reduce((acc, stat) => {
    acc[stat.stat.name] = stat.base_stat;
    return acc;
  }, {});

  return (
    <div 
      className="pokemon-card" 
      onClick={handleClick}
      style={{ '--primary-type-color': primaryTypeColor, background: cardBg }}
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
