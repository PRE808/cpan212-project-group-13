"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HeaderAuth() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checked, setChecked] = useState(false);

  async function loadUser() {
    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await response.json();
      setUser(response.ok ? data.user : null);
    } catch {
      setUser(null);
    } finally {
      setChecked(true);
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  async function logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/login");
      router.refresh();
    } catch {
      router.refresh();
    }
  }

  if (!checked) return null;

  if (!user) {
    return (
      <>
        <Link href="/login">Sign In</Link>
        <Link href="/register">Register</Link>
      </>
    );
  }

  return (
    <>
      <span>{user.email}</span>
      <button type="button" className="cancel-link" onClick={logout}>
        Sign Out
      </button>
    </>
  );
}
