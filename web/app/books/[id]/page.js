import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteBookButton from "../../components/DeleteBookButton";

async function getBook(id) {
  let response;

  try {
    response = await fetch(
      `${process.env.API_URL}/api/books/${id}`,
      { cache: "no-store" }
    );
  } catch {
    throw new Error("Unable to connect to BookTrack API.");
  }

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Unable to load book details.");
  }

  return response.json();
}

export default async function BookDetail({ params }) {
  const { id } = await params;
  const book = await getBook(id);

  return (
    <main className="container">
      <Link href="/" className="details-link">
        Back to My Books
      </Link>

      <section className="detail-card">
        <div className="book-icon">Book</div>

        <span className={`status ${book.status}`}>
          {book.status?.replaceAll("-", " ")}
        </span>

        <h1>{book.title}</h1>
        <p className="author">Written by {book.author}</p>

        <div className="detail-info">
          <p>
            <strong>Publication Year:</strong>{" "}
            {book.publishedYear || "Not provided"}
          </p>
          <p>
            <strong>Rating:</strong>{" "}
            {book.rating ? `${book.rating}/5` : "Not rated"}
          </p>
          <p>
            <strong>Notes:</strong> {book.notes || "No notes added."}
          </p>
        </div>

        <div className="detail-actions">
          <Link
            href={`/books/${book.id}/edit`}
            className="primary-button"
          >
            Edit Book
          </Link>

          <DeleteBookButton id={book.id} />
        </div>
      </section>
    </main>
  );
}

