import React, { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";

export default function StockTake() {
  const [stock, setStock] = useState([
    { id: 1, name: "Diapers", quantity: 20 },
    { id: 2, name: "Baby Wipes", quantity: 50 },
  ]);

  const updateQuantity = (id, newQty) => {
    setStock(
      stock.map((item) => (item.id === id ? { ...item, quantity: parseInt(newQty) } : item))
    );
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Stock Take</h1>
      <Card title="Update Stock">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2">Product</th>
              <th className="px-4 py-2">Quantity</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {stock.map((item) => (
              <tr key={item.id} className="text-center border-b">
                <td className="px-4 py-2">{item.name}</td>
                <td className="px-4 py-2">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, e.target.value)}
                    className="border p-2 rounded w-24"
                  />
                </td>
                <td className="px-4 py-2">
                  <Button color="blue" onClick={() => alert("Stock updated")}>
                    Save
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
