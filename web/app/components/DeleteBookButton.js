"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteBookButton({ id }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmed) return;

    setDeleting(true);
    setError("");

    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error?.message || "Unable to delete book.");
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err.message || "Unable to connect to BookTrack API.");
      setDeleting(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        className="delete-button"
        onClick={handleDelete}
        disabled={deleting}
      >
        {deleting ? "Deleting..." : "Delete Book"}
      </button>

      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
