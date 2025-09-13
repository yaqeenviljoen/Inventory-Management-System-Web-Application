import React, { useState } from "react";
import Card from "../components/Card";

export default function ViewStock() {
  const [stock] = useState([
    { id: 1, name: "Diapers", quantity: 20 },
    { id: 2, name: "Baby Wipes", quantity: 50 },
    { id: 3, name: "Formula Milk", quantity: 15 },
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">View Stock</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stock.map((item) => (
          <Card key={item.id} title={item.name}>
            <p className="text-lg font-semibold">Quantity: {item.quantity}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
