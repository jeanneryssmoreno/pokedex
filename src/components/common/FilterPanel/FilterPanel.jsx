import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './FilterPanel.css'; // Importa los estilos modernos y animaciones
import { useFavorites } from '../../../hooks/useFavorites';
const POKEMON_TYPES = [
  'normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'
];
const GENERATIONS = [1,2,3,4,5,6,7,8,9];


const FilterPanel = ({ filters, onChange }) => {
  const [type, setType] = useState(filters.type || '');
  const [generation, setGeneration] = useState(filters.generation || '');
  const [showFavorites, setShowFavorites] = useState(filters.showFavorites || false);
  const { favorites } = useFavorites();

  // Sincronizar con los filtros externos cuando cambien
  useEffect(() => {
    setType(filters.type || '');
    setGeneration(filters.generation || '');
    setShowFavorites(filters.showFavorites || false);
  }, [filters]);

  useEffect(() => {
    onChange({ type, generation, showFavorites });
  }, [type, generation, showFavorites, onChange]);

  return (
    <div className="filter-panel">
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="">Todos los tipos</option>
        {POKEMON_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
      </select>
      <select value={generation} onChange={e => setGeneration(e.target.value)}>
        <option value="">Todas las generaciones</option>
        {GENERATIONS.map(g => <option key={g} value={g}>{`Gen ${g}`}</option>)}
      </select>
      <button
        className={`filter-panel__favorites-btn${showFavorites ? ' filter-panel__favorites-btn--active' : ''}`}
        title="Ver favoritos"
        onClick={() => setShowFavorites(fav => !fav)}
        style={{ marginLeft: 16, background: showFavorites ? '#ffd700' : '#ffe066', border: '1px solid #ffd700', borderRadius: 8, padding: '6px 14px', fontSize: '1.1rem', color: '#b8860b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
      >
        <span style={{ fontSize: '1.3em', marginRight: 4 }}>★</span> Favoritos
      </button>
    </div>
  );
};

export default FilterPanel;
