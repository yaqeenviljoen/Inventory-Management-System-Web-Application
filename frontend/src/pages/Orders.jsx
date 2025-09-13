import React, { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Orders() {
  const [orders, setOrders] = useState([
    { id: 1, product: "Diapers", quantity: 5, customer: "Alice" },
    { id: 2, product: "Baby Wipes", quantity: 10, customer: "Bob" },
  ]);

  const [newOrder, setNewOrder] = useState({ product: "", quantity: "", customer: "" });

  const addOrder = () => {
    if (!newOrder.product || !newOrder.quantity || !newOrder.customer) return;
    setOrders([
      ...orders,
      {
        id: Date.now(),
        product: newOrder.product,
        quantity: parseInt(newOrder.quantity),
        customer: newOrder.customer,
      },
    ]);
    setNewOrder({ product: "", quantity: "", customer: "" });
  };

  const removeOrder = (id) => {
    setOrders(orders.filter((o) => o.id !== id));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Orders</h1>

      <Card title="Add Order">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Product"
            value={newOrder.product}
            onChange={(e) => setNewOrder({ ...newOrder, product: e.target.value })}
            className="border p-2 rounded flex-1"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={newOrder.quantity}
            onChange={(e) => setNewOrder({ ...newOrder, quantity: e.target.value })}
            className="border p-2 rounded w-32"
          />
          <input
            type="text"
            placeholder="Customer"
            value={newOrder.customer}
            onChange={(e) => setNewOrder({ ...newOrder, customer: e.target.value })}
            className="border p-2 rounded flex-1"
          />
          <Button color="green" onClick={addOrder}>
            Add
          </Button>
        </div>
      </Card>

      <Card title="Order List">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2">Product</th>
              <th className="px-4 py-2">Quantity</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="text-center border-b">
                <td className="px-4 py-2">{o.product}</td>
                <td className="px-4 py-2">{o.quantity}</td>
                <td className="px-4 py-2">{o.customer}</td>
                <td className="px-4 py-2 flex justify-center gap-2">
                  <Button color="red" onClick={() => removeOrder(o.id)}>
                    Remove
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
