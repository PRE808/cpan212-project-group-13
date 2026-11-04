import Link from "next/link";
import { Suspense } from "react";

async function BookList() {
  let books;

  try {
    const response = await fetch("http://localhost:4000/api/books", {
      cache: "no-store",
    });

    if (!response.ok) throw new Error("API unavailable");
    books = await response.json();
  } catch {
    return (
      <div className="message error">
        Unable to connect to BookTrack. Please start your Express API.
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="message">
        <h3>Your collection is empty!</h3>
        <p>Add your first book to get started.</p>
        <Link href="/books/new" className="primary-button">
          Add Your First Book
        </Link>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <article className="book-card" key={book.id}>
          <div className="book-icon">Book</div>
          <span className={`status ${book.status}`}>
            {book.status?.replaceAll("-", " ")}
          </span>
          <h3>{book.title}</h3>
          <p className="author">by {book.author}</p>
          {book.publishedYear && <p className="year">{book.publishedYear}</p>}
          <Link href={`/books/${book.id}`} className="details-link">
            View Details
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="container">
      <section className="welcome">
        <p className="eyebrow">YOUR PERSONAL READING SPACE</p>
        <h1>Welcome to BookTrack</h1>
        <p>
          Keep track of what you read, what you're reading, and what comes next.
        </p>
        <Link href="/books/new" className="primary-button">
          + Add a Book
        </Link>
      </section>

      <section className="books-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>My Books</h2>
          </div>
        </div>

        <Suspense fallback={<p>Loading your books...</p>}>
          <BookList />
        </Suspense>
      </section>
    </main>
  );
}


