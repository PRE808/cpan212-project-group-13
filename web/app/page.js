import Link from "next/link";

export default async function Home({ searchParams }) {
  const params = await searchParams;

  const search = typeof params.search === "string" ? params.search : "";
  const status = typeof params.status === "string" ? params.status : "";
  const sort = typeof params.sort === "string" ? params.sort : "createdAt";
  const page = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);

  const query = new URLSearchParams({
    page: String(page),
    limit: "10",
    sort,
  });

  if (search) query.set("search", search);
  if (status) query.set("status", status);

  function pageHref(nextPage) {
    const nextQuery = new URLSearchParams(query);
    nextQuery.set("page", String(nextPage));
    return `/?${nextQuery.toString()}`;
  }

  let data;

  try {
    const response = await fetch(
      `${process.env.API_URL}/api/books?${query.toString()}`,
      { cache: "no-store" }
    );

    if (!response.ok) throw new Error("API unavailable");
    data = await response.json();
  } catch {
    return (
      <main className="container">
        <div className="message error">
          Unable to connect to BookTrack. Please start your Express API.
        </div>
      </main>
    );
  }

  const books = data.items || [];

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
            <p>{data.total} books in your collection</p>
          </div>
        </div>

        <form
          method="GET"
          action="/"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "end",
            marginBottom: "24px",
          }}
        >
          <div>
            <label htmlFor="search">Search books</label>
            <input
              id="search"
              name="search"
              type="search"
              placeholder="Title or author..."
              defaultValue={search}
              style={{ display: "block", padding: "10px", marginTop: "5px" }}
            />
          </div>

          <div>
            <label htmlFor="status">Reading status</label>
            <select
              id="status"
              name="status"
              defaultValue={status}
              style={{ display: "block", padding: "10px", marginTop: "5px" }}
            >
              <option value="">All books</option>
              <option value="want-to-read">Want to read</option>
              <option value="reading">Currently reading</option>
              <option value="finished">Finished</option>
            </select>
          </div>

          <div>
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              name="sort"
              defaultValue={sort}
              style={{ display: "block", padding: "10px", marginTop: "5px" }}
            >
              <option value="createdAt">Newest</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          <button type="submit" className="primary-button">
            Apply Filters
          </button>

          <Link href="/" className="details-link">
            Clear Filters
          </Link>
        </form>

        {books.length === 0 ? (
          <div className="message">
            <h3>No books found</h3>
            <p>Try changing your search or filters.</p>
            <Link href="/books/new" className="primary-button">
              Add a Book
            </Link>
          </div>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <article className="book-card" key={book.id}>
                <div className="book-icon">Book</div>
                <span className={`status ${book.status}`}>
                  {book.status?.replaceAll("-", " ")}
                </span>
                <h3>{book.title}</h3>
                <p className="author">by {book.author}</p>
                {book.publishedYear && (
                  <p className="year">{book.publishedYear}</p>
                )}
                <Link href={`/books/${book.id}`} className="details-link">
                  View Details
                </Link>
              </article>
            ))}
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
            margin: "30px 0",
          }}
        >
          {page > 1 ? (
            <Link href={pageHref(page - 1)} className="details-link">
              Previous
            </Link>
          ) : (
            <span>Previous</span>
          )}

          <span>
            Page {data.page} of {data.totalPages}
          </span>

          {page < data.totalPages ? (
            <Link href={pageHref(page + 1)} className="details-link">
              Next
            </Link>
          ) : (
            <span>Next</span>
          )}
        </div>
      </section>
    </main>
  );
}
