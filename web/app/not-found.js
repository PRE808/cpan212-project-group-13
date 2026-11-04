import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <section className="message">
        <h1>Book Not Found</h1>
        <p>Sorry, we couldn't find the book you're looking for.</p>
        <Link href="/" className="primary-button">
          Return to My Books
        </Link>
      </section>
    </main>
  );
}
