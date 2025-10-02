import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [location, setLocation] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  // Sample suggestions - in a real app, these would come from an API
  const sampleLocations = [
    'New York', 'London', 'Tokyo', 'Sydney', 'Moscow',
    'Paris', 'Beijing', 'Cairo', 'Rio de Janeiro', 'Mumbai'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim()) {
      onSearch(location.trim());
      setLocation('');
      setSuggestions([]);
    }
  };

  const handleChange = (e) => {
    const input = e.target.value;
    setLocation(input);
    
    if (input.length > 1) {
      // Filter locations that match input (case-insensitive)
      const filtered = sampleLocations.filter(loc => 
        loc.toLowerCase().includes(input.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // Limit to 5 suggestions
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setLocation(suggestion);
    setSuggestions([]);
    onSearch(suggestion);
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-container">
          <input
            type="text"
            value={location}
            onChange={handleChange}
            placeholder="Enter a location name"
            className="search-input"
            aria-label="Search for a location"
          />
          {suggestions.length > 0 && (
            <div className="suggestions">
              {suggestions.map((suggestion, index) => (
                <div 
                  key={index} 
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>
        <button type="submit" className="search-button">
          <span className="search-icon">🔍</span>
          <span className="search-text">Search</span>
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
