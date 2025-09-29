import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPokemon, getPokemonImageUrl, getTypeColor } from '../../../services/pokemonApi';
import './PokemonDetail.css';

const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    if (id) {
      loadPokemon();
    }
  }, [id]);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemon(id);
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="pokemon-detail pokemon-detail--loading">
        <div className="pokemon-detail__skeleton">
          <div className="pokemon-detail__header-skeleton">
            <div className="pokemon-detail__back-skeleton"></div>
            <div className="pokemon-detail__title-skeleton"></div>
          </div>
          <div className="pokemon-detail__content-skeleton">
            <div className="pokemon-detail__image-skeleton"></div>
            <div className="pokemon-detail__info-skeleton">
              <div className="pokemon-detail__name-skeleton"></div>
              <div className="pokemon-detail__types-skeleton"></div>
            </div>
          </div>
          <div className="pokemon-detail__tabs-skeleton">
            <div className="pokemon-detail__tab-skeleton"></div>
            <div className="pokemon-detail__tab-skeleton"></div>
            <div className="pokemon-detail__tab-skeleton"></div>
          </div>
          <div className="pokemon-detail__stats-skeleton">
            <div className="pokemon-detail__stat-skeleton"></div>
            <div className="pokemon-detail__stat-skeleton"></div>
            <div className="pokemon-detail__stat-skeleton"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pokemon-detail pokemon-detail--error">
        <button onClick={handleGoBack} className="pokemon-detail__back-btn">
          ← Volver
        </button>
        <div className="pokemon-detail__error">
          <span>⚠️</span>
          <h2>Error al cargar Pokémon</h2>
          <p>{error}</p>
          <button onClick={loadPokemon} className="pokemon-detail__retry-btn">
            Intentar de nuevo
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
  const detailBg = typeGradients[primaryType] || typeGradients['normal'];
  
  // Organizar estadísticas
  const stats = pokemon.stats.reduce((acc, stat) => {
    acc[stat.stat.name] = {
      value: stat.base_stat,
      effort: stat.effort
    };
    return acc;
  }, {});

  // Obtener movimientos (limitados a los primeros 10)
  const moves = pokemon.moves.slice(0, 10).map(move => ({
    name: move.move.name.replace(/-/g, ' '),
    level: move.version_group_details[0]?.level_learned_at || 0
  }));

  const tabs = [
    { id: 'stats', label: 'Estadísticas', icon: '📊' },
    { id: 'moves', label: 'Movimientos', icon: '⚔️' },
    { id: 'about', label: 'Información', icon: 'ℹ️' }
  ];

  return (
    <div 
      className="pokemon-detail"
      style={{ '--primary-type-color': primaryTypeColor, background: detailBg }}
    >
      {/* Header */}
      <div className="pokemon-detail__header">
        <button onClick={handleGoBack} className="pokemon-detail__back-btn">
          ← Volver
        </button>
        <div className="pokemon-detail__title">
          <h1>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h1>
          <span className="pokemon-detail__id">#{pokemon.id.toString().padStart(3, '0')}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="pokemon-detail__content">
        {/* Imagen y tipos a la izquierda */}
        <div className="pokemon-detail__image-section">
          <div className="pokemon-detail__image-container">
            <img
              src={getPokemonImageUrl(pokemon.id)}
              alt={pokemon.name}
              className="pokemon-detail__image"
              onError={(e) => {
                e.target.src = '/src/assets/pokemon-placeholder.png';
              }}
            />
          </div>
          <div className="pokemon-detail__types" style={{ marginTop: '1.2rem' }}>
            {pokemon.types.map((typeSlot, index) => (
              <span
                key={index}
                className="pokemon-detail__type"
                style={{ backgroundColor: getTypeColor(typeSlot.type.name) }}
              >
                {typeSlot.type.name}
              </span>
            ))}
          </div>
        </div>
        {/* Info y tabs a la derecha */}
        <div className="pokemon-detail__info" style={{ width: '100%', maxWidth: 600, margin: '0 auto', background: 'rgba(255,255,255,0.92)', borderRadius: 18, boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
          <div className="pokemon-detail__tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`pokemon-detail__tab ${activeTab === tab.id ? 'pokemon-detail__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="pokemon-detail__tab-icon">{tab.icon}</span>
                <span className="pokemon-detail__tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="pokemon-detail__tab-content">
            {activeTab === 'stats' && (
              <div className="pokemon-detail__stats">
                <h3>Estadísticas Base</h3>
                <div className="pokemon-detail__stats-grid">
                  {Object.entries(stats).map(([statName, statData]) => (
                    <div key={statName} className="pokemon-detail__stat">
                      <div className="pokemon-detail__stat-header">
                        <span className="pokemon-detail__stat-name">
                          {statName.replace(/-/g, ' ').toUpperCase()}
                        </span>
                        <span className="pokemon-detail__stat-value">{statData.value}</span>
                      </div>
                      <div className="pokemon-detail__stat-bar">
                        <div 
                          className="pokemon-detail__stat-bar-fill"
                          style={{ 
                            width: `${Math.min((statData.value / 255) * 100, 100)}%`,
                            backgroundColor: primaryTypeColor
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'moves' && (
              <div className="pokemon-detail__moves">
                <h3>Movimientos Principales</h3>
                <div className="pokemon-detail__moves-grid">
                  {moves.map((move, index) => (
                    <div key={index} className="pokemon-detail__move">
                      <span className="pokemon-detail__move-name">
                        {move.name.charAt(0).toUpperCase() + move.name.slice(1)}
                      </span>
                      {move.level > 0 && (
                        <span className="pokemon-detail__move-level">Nv. {move.level}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'about' && (
              <div className="pokemon-detail__about">
                <h3>Información General</h3>
                <div className="pokemon-detail__about-grid">
                  <div className="pokemon-detail__about-item">
                    <span className="pokemon-detail__about-label">Altura</span>
                    <span className="pokemon-detail__about-value">
                      {(pokemon.height * 0.1).toFixed(1)} m
                    </span>
                  </div>
                  <div className="pokemon-detail__about-item">
                    <span className="pokemon-detail__about-label">Peso</span>
                    <span className="pokemon-detail__about-value">
                      {(pokemon.weight * 0.1).toFixed(1)} kg
                    </span>
                  </div>
                  <div className="pokemon-detail__about-item">
                    <span className="pokemon-detail__about-label">Experiencia Base</span>
                    <span className="pokemon-detail__about-value">{pokemon.base_experience}</span>
                  </div>
                  <div className="pokemon-detail__about-item">
                    <span className="pokemon-detail__about-label">Orden</span>
                    <span className="pokemon-detail__about-value">{pokemon.order}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="pokemon-detail__glow"></div>
    </div>
  );
};

export default PokemonDetail;

