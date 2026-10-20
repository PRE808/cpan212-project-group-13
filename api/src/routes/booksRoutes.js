import { Router } from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from "../controllers/booksController.js";
import { searchBooks } from "../controllers/externalApiController.js";

const router = Router();

// Search Open Library — keep this before /:id
router.get("/search", searchBooks);

// Books CRUD routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", createBook);
router.patch("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;
