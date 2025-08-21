import React, { useState } from 'react';
import axios from 'axios';

function AddItem({ refreshList }) {
  const [item, setItem] = useState({
    itemCode: '', itemDesc: '', itemCost: 0, itemSell: 0, itemQty: 0
  });

  const handleChange = e => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:5000/items', item);
      refreshList(); // refresh list after adding
    } catch (err) {
      console.error(err);
      alert('Error adding item');
    }
  };

  return (
    <div>
      <input name="itemCode" placeholder="Code" onChange={handleChange} />
      <input name="itemDesc" placeholder="Description" onChange={handleChange} />
      <input name="itemCost" placeholder="Cost" type="number" onChange={handleChange} />
      <input name="itemSell" placeholder="Sell Price" type="number" onChange={handleChange} />
      <input name="itemQty" placeholder="Quantity" type="number" onChange={handleChange} />
      <button onClick={handleSubmit}>Add Item</button>
    </div>
  );
}

export default AddItem;
