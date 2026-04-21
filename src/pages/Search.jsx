import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ImageCard from '../components/ImageCard';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2) {
      setLoading(true);
      try {
        const res = await api.get('/search/photos', {
          params: { query: value, per_page: 20 }
        });
        setResults(res.data.results);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    }
  };

  return (
    <div className="search-page">
      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for high-res images..." 
          value={query}
          onChange={handleSearch}
        />
      </div>
      
      <div className="grid">
        {results.map(img => (
          <ImageCard key={img.id} image={img} />
        ))}
      </div>

      {query.length > 0 && results.length === 0 && !loading && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No images found for "{query}"</p>
      )}
    </div>
  );
};

export default Search;

