"use client";

import { useBooks } from "../context/BookContext";

export default function Notification() {
  const { notification, clearNotification } = useBooks();

  if (!notification) return null;

  return (
    <div className="notification" role="status">
      <span>{notification}</span>
      <button onClick={clearNotification} aria-label="Close notification">
        X
      </button>
    </div>
  );
}
