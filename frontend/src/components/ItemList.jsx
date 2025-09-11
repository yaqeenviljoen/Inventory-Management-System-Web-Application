import React from "react";

export default function ItemList({ items }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      {items.length === 0 ? (
        <p>No items yet</p>
      ) : (
        <ul className="divide-y">
          {items.map((item, index) => (
            <li key={index} className="py-2 flex justify-between">
              <span>{item.name}</span>
              <span>${item.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
