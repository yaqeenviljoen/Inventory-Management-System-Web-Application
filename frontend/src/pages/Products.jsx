import React, { useState } from "react";
import AddItem from "../components/AddItem";
import ItemList from "../components/ItemList";
import SearchItem from "../components/SearchItem";

export default function Products() {
  const [items, setItems] = useState([]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Products</h1>
      <div className="mb-6 flex gap-4">
        <SearchItem />
        <AddItem setItems={setItems} />
      </div>
      <ItemList items={items} />
    </div>
  );
}
