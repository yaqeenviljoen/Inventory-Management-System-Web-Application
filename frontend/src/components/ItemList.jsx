import React from 'react';

function ItemList({ items, handleDelete }) {
  return (
    <table border="1" cellPadding="5">
      <thead>
        <tr>
          <th>Code</th>
          <th>Description</th>
          <th>Quantity</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.itemCode}>
            <td>{item.itemCode}</td>
            <td>{item.itemDesc}</td>
            <td>{item.itemQty}</td>
            <td>
              <button onClick={() => handleDelete(item.itemCode)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ItemList;
