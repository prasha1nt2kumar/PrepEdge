import { useState } from "react";

import { loginUser } from "../services/authService";

import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      setError("");

      await loginUser(email, password);

      navigate("/dashboard");

    } catch (err) {

      setError("Invalid email or password");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >

        <h1 className="text-3xl font-bold mb-2">
          Welcome back
        </h1>

        <p className="text-gray-500 mb-6">
          Login to continue your preparation.
        </p>

        <input
          type="email"
          required
          placeholder="Email address"
          className="border p-3 rounded-lg w-full mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          required
          placeholder="Password"
          className="border p-3 rounded-lg w-full mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-600 mb-4">{error}</p>
        )}

        <button className="bg-blue-600 text-white p-3 rounded-lg w-full">
          Login
        </button>

      </form>

    </div>

  );

}