import React, { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import "../styles/Products.css";

export default function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Diapers", quantity: 20 },
    { id: 2, name: "Baby Wipes", quantity: 50 },
  ]);

  const [newProduct, setNewProduct] = useState({ name: "", quantity: "" });
  const [error, setError] = useState("");

  const addProduct = () => {
    if (!newProduct.name || !newProduct.quantity) return;
    setProducts([
      ...products,
      {
        id: Date.now(),
        name: newProduct.name,
        quantity: parseInt(newProduct.quantity),
      },
    ]);
    setNewProduct({ name: "", quantity: "" });
  };

  const removeProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        if (!Array.isArray(jsonData)) {
          setError("Invalid file format. Expected an array of products.");
          return;
        }

        const newItems = jsonData.map((item) => ({
          id: Date.now() + Math.random(),
          name: item.name || "Unnamed Item",
          quantity: parseInt(item.quantity) || 0,
        }));

        setProducts([...products, ...newItems]);
        setError("");
      } catch (err) {
        setError("Error reading JSON file. Please check format.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="products-page">
      <h1>Products</h1>

      <div className="card-container">
        {/* Add Product */}
        <Card title="Add Product">
          <div className="form-row">
            <input
              type="text"
              placeholder="Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="input-field"
            />
            <input
              type="number"
              placeholder="Quantity"
              value={newProduct.quantity}
              onChange={(e) =>
                setNewProduct({ ...newProduct, quantity: e.target.value })
              }
              className="input-field quantity-field"
            />
            <Button color="green" onClick={addProduct}>
              Add
            </Button>
          </div>
        </Card>

        {/* Bulk Upload */}
        <Card title="Bulk Upload (JSON)">
          <input
            type="file"
            accept=".json"
            onChange={handleFileUpload}
            className="file-input"
          />
          {error && <p className="error-text">{error}</p>}
          <p className="helper-text">
            Upload a JSON file in the format: [{"{"}"name": "Diapers", "quantity": 20{"}"}]
          </p>
        </Card>

        {/* Product List */}
        <Card title="Product List">
          <table className="product-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.quantity}</td>
                  <td>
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
