import React, { useState } from 'react';
import axios from 'axios';

function SearchItem({ setSearchResults }) {
  const [query, setQuery] = useState('');

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/items?name=${query}`);
      setSearchResults(response.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching items');
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search item by name"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchItem;
