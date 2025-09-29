import { useState, useEffect } from 'react';
import './FilterPanel.css'; // Importa los estilos modernos y animaciones

const POKEMON_TYPES = [
  'normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'
];
const GENERATIONS = [1,2,3,4,5,6,7,8,9];

const FilterPanel = ({ filters, onChange }) => {
  const [type, setType] = useState(filters.type || '');
  const [generation, setGeneration] = useState(filters.generation || '');

  useEffect(() => {
    onChange({ type, generation });
  }, [type, generation]);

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
    </div>
  );
};

export default FilterPanel;
