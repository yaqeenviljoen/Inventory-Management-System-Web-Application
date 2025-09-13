import React, { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import "../styles/Products.css"; // make sure this file exists and has dashboard.css contents

export default function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Diapers", quantity: 20 },
    { id: 2, name: "Baby Wipes", quantity: 50 },
  ]);

  const [newProduct, setNewProduct] = useState({ name: "", quantity: "" });

  const addProduct = () => {
    if (!newProduct.name || !newProduct.quantity) return;
    setProducts([
      ...products,
      { id: Date.now(), name: newProduct.name, quantity: parseInt(newProduct.quantity) },
    ]);
    setNewProduct({ name: "", quantity: "" });
  };

  const removeProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="dashboard"> {/* changed from plain div to dashboard for CSS */}
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="card-container"> {/* wrap cards for hover/grid CSS */}
        <Card title="Add Product">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="border p-2 rounded flex-1"
            />
            <input
              type="number"
              placeholder="Quantity"
              value={newProduct.quantity}
              onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
              className="border p-2 rounded w-32"
            />
            <Button color="green" onClick={addProduct}>
              Add
            </Button>
          </div>
        </Card>

        <br/>

        <Card title="Product List">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Quantity</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="text-center border-b">
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">{p.quantity}</td>
                  <td className="px-4 py-2 flex justify-center gap-2">
                    <Button color="red" onClick={() => removeProduct(p.id)}>
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
