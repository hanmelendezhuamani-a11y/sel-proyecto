// src/components/LoginButton.js
import React, { useState } from "react";
import AuthContext from "./components/AuthContext";

export default function LoginButton() {
  const { signInWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleLogin() {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Abriendo Google..." : "Entrar con Google"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
