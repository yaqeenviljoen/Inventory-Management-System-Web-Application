import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchItem from './components/SearchItem';
import ItemList from './components/ItemList';
import AddItem from './components/AddItem';

function App() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/items');
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (itemCode) => {
    try {
      await axios.delete(`http://localhost:5000/items/${itemCode}`);
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>BabyBargains Inventory</h1>
      <SearchItem setSearchResults={setItems} />
      <AddItem refreshList={fetchItems} />
      <ItemList items={items} handleDelete={handleDelete} />
    </div>
  );
}

export default App;
