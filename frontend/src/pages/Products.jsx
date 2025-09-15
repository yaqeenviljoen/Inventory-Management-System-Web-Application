import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import "../styles/Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", quantity: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ 1. Fetch products from backend on page load
  useEffect(() => {
    fetch("http://localhost:5000/api/products") // replace with your backend URL
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  // ✅ 2. Add product (send to backend)
  const addProduct = async () => {
    if (!newProduct.name || !newProduct.quantity) return;

    try {
      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newProduct.name,
          quantity: parseInt(newProduct.quantity),
        }),
      });

      const savedProduct = await response.json();
      setProducts([...products, savedProduct]); // backend returns saved product
      setNewProduct({ name: "", quantity: "" });
    } catch (err) {
      console.error("Error adding product:", err);
      setError("Failed to add product.");
    }
  };

  // ✅ 3. Remove product (delete from backend)
  const removeProduct = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Failed to delete product.");
    }
  };

  // ✅ 4. Handle bulk JSON upload (send to backend)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);

        if (!Array.isArray(jsonData)) {
          setError("Invalid file format. Expected an array of products.");
          return;
        }

        // Send bulk products to backend
        const response = await fetch("http://localhost:5000/api/products/bulk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(jsonData),
        });

        const savedItems = await response.json();
        setProducts([...products, ...savedItems]);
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

      {loading ? (
        <p>Loading products...</p>
      ) : (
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
      )}
    </div>
  );
}
