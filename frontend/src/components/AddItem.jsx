import React, { useState } from "react";

export default function AddItem({ setItems }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) return;
    setItems(prev => [...prev, { name, price }]);
    setName("");
    setPrice("");
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Item Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        onClick={handleAdd}
        className="bg-green-500 hover:bg-green-600 text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  );
}
