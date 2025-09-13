import React from "react";

export default function SearchItem({ query, onChange }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search items..."
        value={query}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 border rounded shadow-sm"
      />
    </div>
  );
}
