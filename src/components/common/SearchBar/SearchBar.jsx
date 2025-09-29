import { useState, useEffect } from 'react';
import './SearchBar.css'; // Importa los estilos modernos y animaciones

const SearchBar = ({ suggestions, onSearch, value, onChange }) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (value && suggestions.length > 0) {
      setFiltered(
        suggestions.filter((s) =>
          s.toLowerCase().includes(value.toLowerCase())
        )
      );
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [value, suggestions]);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Buscar Pokémon..."
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
      />
      <button onClick={() => onSearch(value)}>Buscar</button>
      {showSuggestions && filtered.length > 0 && (
        <ul className="search-bar__suggestions">
          {filtered.slice(0, 8).map((s, i) => (
            <li key={i} onMouseDown={() => { onChange(s); onSearch(s); }}>
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
