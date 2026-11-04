"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="container">
      <section className="message error">
        <h1>Something went wrong</h1>
        <p>BookTrack could not load the information.</p>
        <p>Please check that your Express API is running.</p>
        <button className="primary-button" onClick={reset}>
          Try Again
        </button>
      </section>
    </main>
  );
}
