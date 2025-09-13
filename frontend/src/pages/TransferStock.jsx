import React, { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import "../styles/TransferStock.css"; // custom styles

export default function TransferStock() {
  const [transfer, setTransfer] = useState({
    item: "",
    quantity: "",
    source: "",
    destination: "",
  });

  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setTransfer({ ...transfer, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!transfer.item || !transfer.quantity || !transfer.source || !transfer.destination) {
      alert("Please fill in all fields before submitting.");
      return;
    }
    setShowConfirm(true); // show confirmation prompt
  };

  const confirmTransfer = () => {
    setShowConfirm(false);
    setShowSuccess(true);

    // reset after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setTransfer({ item: "", quantity: "", source: "", destination: "" });
    }, 3000);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Transfer Stock</h1>
      <Card title="New Stock Transfer">
        <div className="flex flex-col gap-4">
          <input
            type="text"
            name="item"
            placeholder="Item Name"
            value={transfer.item}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={transfer.quantity}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="source"
            placeholder="Source Branch"
            value={transfer.source}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="destination"
            placeholder="Destination Branch"
            value={transfer.destination}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <Button color="blue" onClick={handleSubmit}>
            Submit Transfer
          </Button>
        </div>
      </Card>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="overlay">
          <div className="modal">
            <h2 className="font-bold mb-4">Confirm Transfer</h2>
            <p>
              Are you sure you want to transfer{" "}
              <span className="font-semibold">{transfer.quantity}</span> of{" "}
              <span className="font-semibold">{transfer.item}</span> from{" "}
              <span className="font-semibold">{transfer.source}</span> to{" "}
              <span className="font-semibold">{transfer.destination}</span>?
            </p>
            <div className="flex gap-4 mt-6 justify-end">
              <Button color="gray" onClick={() => setShowConfirm(false)}>
                No, Cancel
              </Button>
              <Button color="green" onClick={confirmTransfer}>
                Yes, Continue
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Success Notification */}
      {showSuccess && (
        <div className="notification">
          ✅ Transfer completed successfully!
        </div>
      )}
    </div>
  );
}
