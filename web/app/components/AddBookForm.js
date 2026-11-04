"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useBooks } from "../context/BookContext";

export default function AddBookForm() {
  const router = useRouter();
  const { showNotification } = useBooks();

  const [form, setForm] = useState({
    title: "",
    author: "",
    status: "want-to-read",
    rating: "",
    publishedYear: "",
    notes: "",
    userId: "demo-user",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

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
      rating: form.rating ? Number(form.rating) : undefined,
      publishedYear: form.publishedYear
        ? Number(form.publishedYear)
        : undefined,
    };

    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          const fieldErrors = {};

          const details = data.error?.details;

          if (Array.isArray(details)) {
            details.forEach((item) => {
              fieldErrors[item.field] = item.message;
            });
          } else if (details?.field) {
            fieldErrors[details.field] = details.message;
          }

          setErrors(fieldErrors);
          setServerError(data.error?.message || "Please check your information.");
        } else {
          setServerError(data.error?.message || "Unable to save book.");
        }

        return;
      }

      showNotification("Your book was added successfully!");
      router.push(`/books/${data.id}`);
      router.refresh();
    } catch {
      setServerError("Unable to connect to the BookTrack API.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container">
      <Link href="/" className="details-link">Back to My Books</Link>

      <section className="form-card">
        <p className="eyebrow">GROW YOUR COLLECTION</p>
        <h1>Add a New Book</h1>
        <p className="form-description">
          Enter your book information below.
        </p>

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
            placeholder="Enter book title"
            required
          />
          {errors.title && <p className="field-error">{errors.title}</p>}

          <label htmlFor="author">Author *</label>
          <input
            id="author"
            name="author"
            value={form.author}
            onChange={handleChange}
            placeholder="Enter author name"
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
            placeholder="e.g. 2020"
          />
          {errors.publishedYear && (
            <p className="field-error">{errors.publishedYear}</p>
          )}

          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Your thoughts about this book..."
            rows="4"
          />
          {errors.notes && <p className="field-error">{errors.notes}</p>}

          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >
            {submitting ? "Saving Book..." : "Save Book"}
          </button>

          <Link href="/" className="cancel-link">Cancel</Link>
        </form>
      </section>
    </main>
  );
}





