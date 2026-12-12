import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEARCH_INDEX } from '../../data/catalog';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { SearchIcon } from '../common/Icons';

export function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEscapeKey(onClose, open);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
    setQuery('');
  }, [open]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? SEARCH_INDEX.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.tag.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <div
      className={`search-overlay${open ? ' open' : ''}`}
      id="searchOverlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="search-box">
        <button
          type="button"
          className="cat-modal-close"
          id="searchClose"
          aria-label="Close search"
          onClick={onClose}
        >
          &times;
        </button>
        <h3>Search Nazaakat</h3>
        <div className="search-input-row">
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            id="searchInput"
            placeholder="Search abayas, hijabs, bags, accessories..."
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="search-results" id="searchResults">
          {!trimmed ? (
            <p className="search-hint">
              Try &quot;abaya&quot;, &quot;hijab&quot;, &quot;bag&quot; or
              &quot;accessories&quot;
            </p>
          ) : matches.length === 0 ? (
            <p className="search-empty">
              No results for &quot;{query}&quot;. Try another term.
            </p>
          ) : (
            matches.map((item) => (
              <Link key={item.url} to={item.url} onClick={onClose}>
                <strong>{item.name}</strong>
                <span>{item.tag}</span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
