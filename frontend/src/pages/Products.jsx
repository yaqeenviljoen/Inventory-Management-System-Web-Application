import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ItemList from "../components/ItemList";
import AddItem from "../components/AddItem";
import SearchItem from "../components/SearchItem";
import axios from "axios";

export default function Products() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await axios.get("http://localhost:5000/items");
    setItems(res.data);
  };

  const handleAdd = async (item) => {
    await axios.post("http://localhost:5000/items", item);
    fetchItems();
  };

  const handleDelete = async (code) => {
    await axios.delete(`http://localhost:5000/items/${code}`);
    fetchItems();
  };

  const handleSearch = async (query) => {
    const res = await axios.get(`http://localhost:5000/items?search=${query}`);
    setItems(res.data);
  };

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="p-4 flex-1">
          <h1 className="text-2xl font-bold mb-4">Products</h1>
          <AddItem onAdd={handleAdd} />
          <SearchItem onSearch={handleSearch} />
          <ItemList items={items} onDelete={handleDelete} />
        </main>
      </div>
    </div>
  );
}
