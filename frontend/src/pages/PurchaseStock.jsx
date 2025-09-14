import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import "../styles/PurchaseStock.css";

export default function PurchaseStock() {
  const [suppliers] = useState([
    { id: 1, name: "BabySupplies Co.", contact: "sales@babysupplies.com" },
    { id: 2, name: "KidsEssentials Ltd.", contact: "orders@kidsessentials.com" },
  ]);

  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [catalogue, setCatalogue] = useState([]);
  const [order, setOrder] = useState({});
  const [error, setError] = useState("");
  const [totalCost, setTotalCost] = useState(0);
  const [confirmationStep, setConfirmationStep] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);

  // Mock fetching catalogue from backend
  useEffect(() => {
    if (selectedSupplier) {
      // In future, replace with API call: `/api/suppliers/${selectedSupplier.id}/catalogue`
      const mockCatalogue = [
        { category: "Diapers", items: [{ name: "Newborn Diapers", price: 5 }, { name: "Size 1 Diapers", price: 6 }] },
        { category: "Wipes", items: [{ name: "Baby Wipes Pack", price: 3 }] },
      ];
      setCatalogue(mockCatalogue);

      // Reset order whenever supplier changes
      setOrder({});
      setTotalCost(0);
      setConfirmationStep(false);
      setOrderNumber(null);
    }
  }, [selectedSupplier]);

  // Update quantity per item and recalc subtotal
  const updateQuantity = (category, itemName, qty) => {
    const newOrder = { ...order };
    if (!newOrder[category]) newOrder[category] = {};
    newOrder[category][itemName] = parseInt(qty) || 0;
    setOrder(newOrder);

    // Calculate total cost
    let total = 0;
    catalogue.forEach(cat => {
      cat.items.forEach(i => {
        const q = newOrder[cat.category]?.[i.name] || 0;
        total += i.price * q;
      });
    });
    setTotalCost(total);
  };

  const confirmOrder = () => {
    const number = "PO-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(number);
    setConfirmationStep(true);

    // Future: send order data to backend
    // fetch("/api/orders", { method: "POST", body: JSON.stringify({ supplierId: selectedSupplier.id, order }) })
  };

  const cancelOrder = () => {
    setOrder({});
    setTotalCost(0);
    setConfirmationStep(false);
    setOrderNumber(null);
  };

  return (
    <div className="dashboard">
      <h1>Purchase Stock</h1>

      {/* Supplier Selection */}
      <Card title="Select Supplier">
        <select
          value={selectedSupplier?.id || ""}
          onChange={(e) =>
            setSelectedSupplier(suppliers.find(s => s.id === parseInt(e.target.value)))
          }
        >
          <option value="">-- Select Supplier --</option>
          {suppliers.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        {selectedSupplier && (
          <div className="supplier-details">
            <p><strong>Contact:</strong> {selectedSupplier.contact}</p>
          </div>
        )}
      </Card>

      {/* Supplier Catalogue */}
      {selectedSupplier && catalogue.map(cat => (
        <Card key={cat.category} title={`Category: ${cat.category}`}>
          {cat.items.map(item => (
            <div key={item.name} className="item-row">
              <span>{item.name}</span>
              <span>Price: ${item.price.toFixed(2)}</span>
              <input
                type="number"
                min="0"
                placeholder="Qty"
                value={order[cat.category]?.[item.name] || ""}
                onChange={(e) => updateQuantity(cat.category, item.name, e.target.value)}
              />
              <span>Subtotal: ${(order[cat.category]?.[item.name] || 0 * item.price).toFixed(2)}</span>
            </div>
          ))}
        </Card>
      ))}

      {/* Total & Confirmation */}
      {selectedSupplier && catalogue.length > 0 && (
        <Card title="Order Summary">
          <p><strong>Total Cost:</strong> ${totalCost.toFixed(2)}</p>
          <div className="flex gap-2">
            <Button color="green" onClick={confirmOrder}>Confirm Order</Button>
            <Button color="red" onClick={cancelOrder}>Cancel</Button>
          </div>
        </Card>
      )}

      {confirmationStep && orderNumber && (
        <Card title="Order Confirmation">
          <p>✅ Purchase Order <strong>{orderNumber}</strong> has been sent to <strong>{selectedSupplier.name}</strong> for confirmation.</p>
        </Card>
      )}
    </div>
  );
}
