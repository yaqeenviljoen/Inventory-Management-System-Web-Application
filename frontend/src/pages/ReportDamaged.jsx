// src/pages/ReportDamaged.jsx
import React, { useState } from "react";
import "../styles/ReportDamaged.css";

const ReportDamaged = () => {
  const [search, setSearch] = useState("");
  const [damageLevel, setDamageLevel] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [notification, setNotification] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleConfirm = (confirmed) => {
    setShowConfirm(false);
    if (confirmed) {
      setNotification("✅ Damage report submitted successfully!");
      setSearch("");
      setDamageLevel("");
      setTimeout(() => setNotification(""), 3000);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Report Damaged Item
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Search Item */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Search Item
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter item name"
            className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Search Itemm
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter item name"
            className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            required
          />
        </div>

        {/* Damage Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Damage Level
          </label>
          <select
            value={damageLevel}
            onChange={(e) => setDamageLevel(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            required
          >
            <option value="">Select level</option>
            <option value="slight">Slightly Damaged</option>
            <option value="heavy">Heavy Damage</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition"
        >
          Report Damage
        </button>
      </form>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold mb-4">Are you sure?</h3>
            <p className="text-sm text-gray-600 mb-6">
              Do you really want to submit this damage report?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => handleConfirm(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => handleConfirm(true)}
                className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          {notification}
        </div>
      )}
    </div>
  );
};

export default ReportDamaged;
