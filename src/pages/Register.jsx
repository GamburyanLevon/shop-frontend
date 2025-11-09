import React, { useState } from "react";
import { register as apiRegister } from "../api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = await apiRegister(email, password, name);
    if (res.error) {
      setError(res.error);
    } else {
      setSuccess("Account created! You can now log in.");
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleRegister}
        className="p-8 bg-white shadow rounded-xl w-full max-w-sm space-y-4"
      >
        <h1 className="text-xl font-semibold text-center">Create Account</h1>

        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        {success && <p className="text-green-600 text-sm text-center">{success}</p>}

        <input
          type="text"
          placeholder="Name"
          className="w-full border px-4 py-2 rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border px-4 py-2 rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border px-4 py-2 rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-black text-white py-2 rounded-lg hover:opacity-90">
          Register
        </button>

        <a href="/auth" className="block text-center text-sm text-blue-600 hover:underline">
          Already have an account? Login
        </a>
      </form>
    </div>
  );
}
