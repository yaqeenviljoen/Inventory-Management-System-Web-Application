import React from "react";

export default function Button({ children, onClick, color = "blue", className = "" }) {
  const colors = {
    blue: "bg-blue-500 hover:bg-blue-600 text-white",
    red: "bg-red-500 hover:bg-red-600 text-white",
    green: "bg-green-500 hover:bg-green-600 text-white",
    gray: "bg-gray-500 hover:bg-gray-600 text-white",
  };

  return (
    <button
      onClick={onClick}
      className={`py-2 px-4 rounded ${colors[color]} ${className} transition`}
    >
      {children}
    </button>
  );
}
