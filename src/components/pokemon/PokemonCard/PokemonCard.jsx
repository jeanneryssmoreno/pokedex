import { useState, useEffect } from 'react';
import { fetchPokemon, getPokemonImageUrl, getTypeColor } from '../../../services/pokemonApi';
import { useFavorites } from '../../../hooks/useFavorites';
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
      if (!pokemon) {
        return null;
      }
    }
  };

  const { isFavorite, toggleFavorite } = useFavorites();
  const primaryType = pokemon?.types[0]?.type.name || 'normal';
  const primaryTypeColor = getTypeColor(primaryType);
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
  const stats = pokemon?.stats.reduce((acc, stat) => {
    acc[stat.stat?.name] = stat.base_stat;
    return acc;
  }, {});
  const handleClick = () => {
    if (onClick) onClick(pokemon);
  }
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
      <button
        className={`pokemon-card__favorite-btn${isFavorite(pokemon?.id) ? ' pokemon-card__favorite-btn--active' : ''}`}
        title={isFavorite(pokemon?.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        onClick={e => { e.stopPropagation(); toggleFavorite(pokemon?.id); }}
        tabIndex={0}
        aria-label={isFavorite(pokemon?.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        {isFavorite(pokemon?.id) ? '★' : '☆'}
      </button>
      <div className="pokemon-card__header">
        <span className="pokemon-card__id">#{pokemon?.id.toString().padStart(3, '0')}</span>
        <div className="pokemon-card__types">
          {pokemon?.types.map((typeSlot, index) => (
            <span
              key={index}
              className="pokemon-card__type"
              style={{ backgroundColor: getTypeColor(typeSlot.type?.name) }}
            >
              {typeSlot.type?.name}
            </span>
          ))}
        </div>
      </div>
      <div className="pokemon-card__image-container">
        <img
          src={getPokemonImageUrl(pokemon?.id)}
          alt={pokemon?.name}
          className="pokemon-card__image"
          loading="lazy"
          onError={(e) => {
            e.target.src = '/src/assets/pokemon-placeholder.png';
          }}
        />
      </div>
      <div className="pokemon-card__content">
        <div className="pokemon-card__info">
          <h3 className="pokemon-card__name">{pokemon?.name}</h3>
          <div className="pokemon-card__stats">
            <div className="pokemon-card__stat">
              <div className="pokemon-card__stat-icon">❤️</div>
              <div className="pokemon-card__stat-info">
                <span className="pokemon-card__stat-label">HP</span>
                <span className="pokemon-card__stat-value">{stats?.hp || 0}</span>
              </div>
            </div>
            <div className="pokemon-card__stat">
              <div className="pokemon-card__stat-icon">⚔️</div>
              <div className="pokemon-card__stat-info">
                <span className="pokemon-card__stat-label">ATK</span>
                <span className="pokemon-card__stat-value">{stats?.attack || 0}</span>
              </div>
            </div>
            <div className="pokemon-card__stat">
              <div className="pokemon-card__stat-icon">🛡️</div>
              <div className="pokemon-card__stat-info">
                <span className="pokemon-card__stat-label">DEF</span>
                <span className="pokemon-card__stat-value">{stats?.defense || 0}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pokemon-card__abilities">
          {pokemon?.abilities?.slice(0, 2).map((ability, index) => (
            <span key={index} className="pokemon-card__ability">
              {ability.ability.name}
            </span>
          ))}
        </div>
        
        <div className="pokemon-card__footer">
          <div className="pokemon-card__weight-height">
            <span className="pokemon-card__metric">
              <span className="pokemon-card__metric-icon">⚖️</span>
              {(pokemon?.weight / 10).toFixed(1)}kg
            </span>
            <span className="pokemon-card__metric">
              <span className="pokemon-card__metric-icon">📏</span>
              {(pokemon?.height / 10).toFixed(1)}m
            </span>
          </div>
        </div>
      </div>
      
      <div className="pokemon-card__glow"></div>
      <div className="pokemon-card__shine"></div>
    </div>
  )
};

export default PokemonCard;
