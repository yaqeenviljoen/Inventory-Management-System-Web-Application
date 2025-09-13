import React from "react";

export default function ItemList({ items }) {
  if (!items.length)
    return <p className="text-gray-500">No items available.</p>;

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-white shadow rounded p-4 flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">{item.name}</p>
            <p className="text-gray-500">${item.price}</p>
          </div>
          <button className="text-red-500 hover:text-red-700">Delete</button>
        </div>
      ))}
    </div>
  );
}
