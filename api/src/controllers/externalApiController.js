const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map();

export async function searchBooks(req, res, next) {
  const query = String(req.query.q ?? "").trim();

  if (!query) {
    return next({
      status: 400,
      message: "Search query is required",
      details: [{ field: "q", message: "Provide a search term using ?q=..." }]
    });
  }

  const cacheKey = query.toLowerCase();
  const cached = cache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    console.log(`[Open Library] Cache hit: "${query}"`);
    return res.status(200).json(cached.data);
  }

  if (cached) {
    cache.delete(cacheKey);
  }

  let response;

  try {
    const url = new URL("https://openlibrary.org/search.json");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", "10");

    response = await fetch(url, {
      signal: AbortSignal.timeout(5000)
    });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return next({
        status: 504,
        message: "Open Library request timed out",
        details: null
      });
    }

    return next({
      status: 502,
      message: "Could not reach Open Library",
      details: null
    });
  }

  if (!response.ok) {
    return next({
      status: 502,
      message: "Open Library returned an error",
      details: { upstreamStatus: response.status }
    });
  }

  let payload;

  try {
    payload = await response.json();
  } catch {
    return next({
      status: 502,
      message: "Open Library returned invalid JSON",
      details: null
    });
  }

  const data = {
    query,
    totalResults: payload.numFound ?? 0,
    books: (payload.docs ?? []).map((book) => ({
      title: book.title ?? "Untitled",
      author: book.author_name?.[0] ?? "Unknown author",
      firstPublishedYear: book.first_publish_year ?? null,
      openLibraryKey: book.key ?? null
    }))
  };

  cache.set(cacheKey, {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS
  });

  return res.status(200).json(data);
}
