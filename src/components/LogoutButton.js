// src/components/LogoutButton.js
import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function LogoutButton() {
  const { logout } = useAuth();

  return <button onClick={logout}>Cerrar sesión</button>;
}
