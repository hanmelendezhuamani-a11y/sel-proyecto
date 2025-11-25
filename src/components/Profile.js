// src/components/Profile.js
import React from "react";
import { useAuth } from "../contexts/AuthContext";
import LogoutButton from "./LogoutButton";

export default function Profile() {
  const { user } = useAuth();
  if (!user) return <p>No autenticado</p>;

  return (
    <div>
      <img src={user.photoURL} alt={user.displayName} width={48} height={48} />
      <p>{user.displayName}</p>
      <p>{user.email}</p>
      <LogoutButton />
    </div>
  );
}
