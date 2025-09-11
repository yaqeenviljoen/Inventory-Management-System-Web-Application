import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-500 text-white p-4 flex justify-between">
      <h1 className="font-bold">BabyBargains IMS</h1>
      <button>Logout</button>
    </nav>
  );
}
