import React, { useState } from "react";

export default function SearchItem() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${query}`);
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Search Item"
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded"
      >
        Search
      </button>
    </div>
  );
}
