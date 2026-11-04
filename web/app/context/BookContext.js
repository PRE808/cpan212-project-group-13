"use client";

import { createContext, useContext, useState } from "react";

const BookContext = createContext(null);

export function BookProvider({ children }) {
  const [notification, setNotification] = useState("");

  function showNotification(message) {
    setNotification(message);
  }

  function clearNotification() {
    setNotification("");
  }

  return (
    <BookContext.Provider
      value={{
        notification,
        showNotification,
        clearNotification,
      }}
    >
      {children}
    </BookContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BookContext);

  if (!context) {
    throw new Error("useBooks must be used inside BookProvider");
  }

  return context;
}
