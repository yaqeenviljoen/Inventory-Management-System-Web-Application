import React from "react";

export default function Login() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-96 p-6 bg-white rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-4">Sign In</h1>
        <input className="w-full mb-3 p-2 border rounded" type="text" placeholder="Email" />
        <input className="w-full mb-3 p-2 border rounded" type="password" placeholder="Password" />
        <button className="w-full bg-blue-500 text-white py-2 rounded">Login</button>
      </div>
    </div>
  );
}
