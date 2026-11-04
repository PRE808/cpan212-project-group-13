"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditBookForm({ id }) {
  const router = useRouter();

  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    async function loadBook() {
      try {
        const response = await fetch(`/api/books/${id}`);

        if (response.status === 404) {
          setServerError("Book not found.");
          return;
        }

        if (!response.ok) throw new Error("Unable to load book.");

        const book = await response.json();

        setForm({
          title: book.title || "",
          author: book.author || "",
          status: book.status || "want-to-read",
          rating: book.rating ?? "",
          publishedYear: book.publishedYear ?? "",
          notes: book.notes || "",
          userId: book.userId || "demo-user",
        });
      } catch {
        setServerError("Unable to connect to BookTrack API.");
      } finally {
        setLoading(false);
      }
    }

    loadBook();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitting(true);
    setErrors({});
    setServerError("");

    const payload = {
      ...form,
      rating: form.rating === "" ? undefined : Number(form.rating),
      publishedYear: form.publishedYear === ""
        ? undefined
        : Number(form.publishedYear),
    };

    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = response.status === 204 ? {} : await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          const fieldErrors = {};
          const details = data.error?.details;

          if (Array.isArray(details)) {
            details.forEach((item) => {
              fieldErrors[item.field] = item.message;
            });
          }

          setErrors(fieldErrors);
          setServerError(data.error?.message || "Please check your information.");
        } else {
          setServerError(data.error?.message || "Unable to update book.");
        }

        return;
      }

      router.push(`/books/${id}`);
      router.refresh();
    } catch {
      setServerError("Unable to connect to BookTrack API.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <main className="container">Loading book information...</main>;
  }

  if (!form) {
    return (
      <main className="container">
        <div className="message error">{serverError}</div>
        <Link href="/" className="details-link">Back to My Books</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <Link href={`/books/${id}`} className="details-link">
        Back to Book Details
      </Link>

      <section className="form-card">
        <p className="eyebrow">UPDATE YOUR COLLECTION</p>
        <h1>Edit Book</h1>
        <p className="form-description">Update your book information below.</p>

        {serverError && (
          <div className="form-error" role="alert">{serverError}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="title">Book Title *</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
          {errors.title && <p className="field-error">{errors.title}</p>}

          <label htmlFor="author">Author *</label>
          <input
            id="author"
            name="author"
            value={form.author}
            onChange={handleChange}
            required
          />
          {errors.author && <p className="field-error">{errors.author}</p>}

          <label htmlFor="status">Reading Status *</label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="want-to-read">Want to Read</option>
            <option value="reading">Currently Reading</option>
            <option value="finished">Finished</option>
          </select>
          {errors.status && <p className="field-error">{errors.status}</p>}

          <label htmlFor="rating">Rating (1–5)</label>
          <select
            id="rating"
            name="rating"
            value={form.rating}
            onChange={handleChange}
          >
            <option value="">Not rated</option>
            <option value="1">1 Star</option>
            <option value="2">2 Stars</option>
            <option value="3">3 Stars</option>
            <option value="4">4 Stars</option>
            <option value="5">5 Stars</option>
          </select>
          {errors.rating && <p className="field-error">{errors.rating}</p>}

          <label htmlFor="publishedYear">Publication Year</label>
          <input
            id="publishedYear"
            name="publishedYear"
            type="number"
            min="1"
            value={form.publishedYear}
            onChange={handleChange}
          />
          {errors.publishedYear && (
            <p className="field-error">{errors.publishedYear}</p>
          )}

          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            rows="4"
            value={form.notes}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="primary-button submit-button"
            disabled={submitting}
          >
            {submitting ? "Saving Changes..." : "Save Changes"}
          </button>

          <Link href={`/books/${id}`} className="cancel-link">Cancel</Link>
        </form>
      </section>
    </main>
  );
}
