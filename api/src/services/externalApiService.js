
const CACHE_TTL = 60 * 1000;
const REQUEST_TIMEOUT = 5000;

const cache = new Map();

export async function searchOpenLibrary(query) {
  const cacheKey = query.toLowerCase().trim();

  // Return a cached response if it has not expired
  const cached = cache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    console.log(`Open Library cache hit: "${cacheKey}"`);
    return cached.data;
  }

  if (cached) {
    cache.delete(cacheKey);
  }

  let response;

  try {
    response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`,
      {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT),
        headers: {
          "User-Agent": "BookTrack/1.0"
        }
      }
    );
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      const timeoutError = new Error("Open Library request timed out");
      timeoutError.status = 504;
      timeoutError.details = null;
      throw timeoutError;
    }

    const apiError = new Error("Could not reach Open Library");
    apiError.status = 502;
    apiError.details = null;
    throw apiError;
  }

  if (!response.ok) {
    const apiError = new Error("Open Library returned an error");
    apiError.status = 502;
    apiError.details = { upstreamStatus: response.status };
    throw apiError;
  }

  let externalData;

  try {
    externalData = await response.json();
  } catch {
    const apiError = new Error("Open Library returned invalid JSON");
    apiError.status = 502;
    apiError.details = null;
    throw apiError;
  }

  // Return our own JSON shape, not the raw external response
  const data = {
    query,
    results: (externalData.docs || []).slice(0, 10).map((book) => ({
      title: book.title || "Unknown title",
      author: book.author_name?.[0] || "Unknown author",
      publishedYear: book.first_publish_year ?? null
    }))
  };

  cache.set(cacheKey, {
    data,
    expiresAt: Date.now() + CACHE_TTL
  });

  return data;
}
