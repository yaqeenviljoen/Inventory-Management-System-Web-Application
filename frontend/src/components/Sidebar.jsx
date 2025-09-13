import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Orders", path: "/orders" },
    { name: "Stock Take", path: "/stock-take" },
    { name: "View Stock", path: "/view-stock" },
    { name: "Transfer Stock", path: "/transfer-stock" },
    { name: "Report", path: "/report-damaged" },
];

  return (
    <aside className="w-64 bg-white shadow-md p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-blue-600">BabyBargains IMS</h1>
      <nav className="flex flex-col gap-4">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="text-gray-700 hover:text-blue-600 font-semibold py-2 px-3 rounded hover:bg-gray-100 transition"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
