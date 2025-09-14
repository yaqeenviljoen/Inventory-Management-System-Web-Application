import React, { useState } from "react";
import Card from "../components/Card";
import "../styles/ViewStock.css";

export default function ViewStock() {
  const [stock] = useState([
    { id: 1, name: "Diapers", quantity: 20 },
    { id: 2, name: "Baby Wipes", quantity: 50 },
    { id: 3, name: "Formula Milk", quantity: 15 },
  ]);

  return (
    <div className="ViewStock">
      <h1>View Stock</h1>
      <div className="card-container">
        {stock.map((item) => (
          <Card key={item.id} title={item.name}>
            <p>Quantity: {item.quantity}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
