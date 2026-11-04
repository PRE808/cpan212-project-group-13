"use client";

import { useState } from "react";
import Link from "next/link";
import { useBooks } from "../context/BookContext";

export default function BookSearch() {
  const { showNotification } = useBooks();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function searchBooks(event) {
    event.preventDefault();

    if (!query.trim()) {
      setError("Please enter a book title.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setResults([]);

    try {
      const response = await fetch(
        `/api/books/search?q=${encodeURIComponent(query)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Search failed.");
      }

      setResults(data.docs || []);
      if (!data.docs?.length) {
        setMessage("No books found. Try another search.");
      }
    } catch (err) {
      setError(err.message || "Unable to search for books.");
    } finally {
      setLoading(false);
    }
  }

  async function addBook(book) {
    setError("");
    setMessage("");

    const payload = {
      title: book.title,
      author: book.author_name?.[0] || "Unknown",
      status: "want-to-read",
      publishedYear: book.first_publish_year || undefined,
      userId: "demo-user",
    };

    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Could not add book.");
      }

      setMessage(`"${book.title}" was added to your collection!`);
      showNotification("Book added from Open Library!");
    } catch (err) {
      setError(err.message || "Unable to add book.");
    }
  }

  return (
    <main className="container">
      <section className="welcome">
        <p className="eyebrow">DISCOVER YOUR NEXT READ</p>
        <h1>Find Your Next Book</h1>
        <p>Search millions of books using Open Library.</p>
      </section>

      <section className="search-card">
        <h2>Search Open Library</h2>

        <form onSubmit={searchBooks} className="search-form">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter a book title..."
          />

          <button className="primary-button" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <p className="form-error">{error}</p>}
        {message && <p className="success-message">{message}</p>}

        <div className="search-results">
          {results.map((book, index) => (
            <article className="search-result" key={book.key || index}>
              <div>
                <h3>{book.title}</h3>
                <p>Author: {book.author_name?.join(", ") || "Unknown"}</p>
                <p>First published: {book.first_publish_year || "Unknown"}</p>
              </div>

              <button
                className="primary-button"
                onClick={() => addBook(book)}
              >
                + Add to My Books
              </button>
            </article>
          ))}
        </div>

        <Link href="/" className="details-link">
          Back to My Books
        </Link>
      </section>
    </main>
  );
}

