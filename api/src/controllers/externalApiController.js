
import { searchOpenLibrary } from "../services/externalApiService.js";

export async function searchBooks(req, res, next) {
  const query = req.query.q;

  if (typeof query !== "string" || !query.trim()) {
    return res.status(400).json({
      error: {
        message: "A search query is required",
        details: {
          field: "q",
          message: "Provide a non-empty search query"
        }
      }
    });
  }

  try {
    const data = await searchOpenLibrary(query.trim());
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
}
