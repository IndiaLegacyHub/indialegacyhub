"use client";

import React, { useState } from "react";
import Navbar from "../../../components/Navbar.jsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Basic front-end validation (optional)
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill all the fields.");
      setLoading(false);
      return;
    }

    // Simple email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      // Mock async registration call
      // Replace this with actual API call, e.g., fetch('/api/register', {...})
      await new Promise((res) => setTimeout(res, 1500));

      setSuccess("Registration successful! You can now login.");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar page="1" />
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="bg-white p-8 rounded shadow-md w-full max-w-md border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-center text-slate-700">Register</h2>

          {error && (
            <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
          )}
          {success && (
            <p className="text-green-600 text-sm mb-4 text-center">{success}</p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded text-slate-700 bg-gray-50"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded text-slate-700 bg-gray-50"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-6 px-4 py-2 border border-gray-300 rounded text-slate-700 bg-gray-50"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded text-white transition ${
                loading ? "bg-orange-300 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <a href="/login" className="text-orange-600 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}