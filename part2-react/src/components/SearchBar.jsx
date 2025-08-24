import React, { useState } from 'react';

function SearchBar({ onSearch }) {
    
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
      onSearch(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search for a recipe..."
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
