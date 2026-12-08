import { Router } from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from "../controllers/booksController.js";
import { searchBooks } from "../controllers/externalApiController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

// Public Open Library search
router.get("/search", searchBooks);

// Read routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// Protected CRUD routes
router.post("/", requireAuth, createBook);
router.patch("/:id", requireAuth, updateBook);
router.delete("/:id", requireAuth, deleteBook);

export default router;
