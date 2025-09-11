import React, { useState } from "react";

export default function SearchItem({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <div className="mb-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by item name"
        className="border p-2 rounded w-full"
      />
      <button onClick={() => onSearch(query)} className="bg-blue-500 text-white p-2 rounded mt-2">
        Search
      </button>
    </div>
  );
}
