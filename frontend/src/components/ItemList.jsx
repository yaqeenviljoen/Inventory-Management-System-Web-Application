import React from "react";

export default function ItemList({ items, onDelete }) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Code</th>
          <th>Description</th>
          <th>Cost</th>
          <th>Sell</th>
          <th>Qty</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.itemCode}>
            <td>{item.itemCode}</td>
            <td>{item.itemDesc}</td>
            <td>{item.itemCost}</td>
            <td>{item.itemSell}</td>
            <td>{item.itemQty}</td>
            <td>
              <button onClick={() => onDelete(item.itemCode)} className="bg-red-500 text-white p-1 rounded">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
