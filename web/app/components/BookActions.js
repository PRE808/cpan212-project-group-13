"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DeleteBookButton from "./DeleteBookButton";

export default function BookActions({ bookId, ownerId }) {
  const [canManage, setCanManage] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    async function checkOwnership() {
      try {
        const response = await fetch("/api/auth/me", {
          cache: "no-store"
        });

        if (!response.ok) return;

        const data = await response.json();
        const user = data.user;

        setCanManage(
          user.role === "admin" ||
          String(user.id) === String(ownerId)
        );
      } catch {
        setCanManage(false);
      } finally {
        setChecked(true);
      }
    }

    checkOwnership();
  }, [ownerId]);

  if (!checked || !canManage) return null;

  return (
    <div className="detail-actions">
      <Link href={`/books/${bookId}/edit`} className="primary-button">
        Edit Book
      </Link>
      <DeleteBookButton id={bookId} />
    </div>
  );
}
