import React, { useState } from "react";

export default function AddItem({ onAdd }) {
  const [item, setItem] = useState({
    itemCode: "",
    itemDesc: "",
    itemCost: "",
    itemSell: "",
    itemQty: "",
  });

  const handleChange = (e) => setItem({ ...item, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    onAdd(item);
    setItem({ itemCode: "", itemDesc: "", itemCost: "", itemSell: "", itemQty: "" });
  };

  return (
    <div className="border p-4 rounded mb-4">
      <h2 className="font-bold mb-2">Add Item</h2>
      <input name="itemCode" placeholder="Code" value={item.itemCode} onChange={handleChange} className="border p-1 mb-2 w-full"/>
      <input name="itemDesc" placeholder="Description" value={item.itemDesc} onChange={handleChange} className="border p-1 mb-2 w-full"/>
      <input name="itemCost" placeholder="Cost" value={item.itemCost} onChange={handleChange} className="border p-1 mb-2 w-full"/>
      <input name="itemSell" placeholder="Sell Price" value={item.itemSell} onChange={handleChange} className="border p-1 mb-2 w-full"/>
      <input name="itemQty" placeholder="Quantity" value={item.itemQty} onChange={handleChange} className="border p-1 mb-2 w-full"/>
      <button onClick={handleSubmit} className="bg-green-500 text-white p-2 rounded">Add</button>
    </div>
  );
}
