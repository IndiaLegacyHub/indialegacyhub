"use client";

import Navbar from "../../../components/Navbar.jsx";
import { useContext } from 'react';


export default function Login() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar page="1" />
      <div className="flex flex-1 items-center justify-center">
        <div className="bg-white p-8 rounded shadow-md w-full max-w-md border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-center text-slate-700">Login</h2>
          <form>
            <input type="email" placeholder="Email" className="w-full mb-4 px-4 py-2 border border-gray-300 rounded text-slate-700 bg-gray-50" required />
            <input type="password" placeholder="Password" className="w-full mb-6 px-4 py-2 border border-gray-300 rounded text-slate-700 bg-gray-50" required />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Login</button>
          </form>
          <p className="mt-4 text-center text-sm text-slate-600">
            Don't have an account? <a href="/register" className="text-blue-600 hover:underline">Register</a>
          </p>
        </div>
      </div>
    </div>
  );
}
