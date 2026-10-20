import { randomUUID } from "node:crypto";
import {
  createBookSchema,
  updateBookSchema
} from "../validators/booksValidator.js";

const books = [
  {
    id: randomUUID(),
    title: "Harry Potter and the Philosopher's Stone",
    author: "J. K. Rowling",
    status: "finished",
    rating: 5,
    notes: "A great fantasy book",
    publishedYear: 1997,
    userId: "demo-user"
  },
  {
    id: randomUUID(),
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    status: "reading",
    rating: 4,
    notes: "",
    publishedYear: 1937,
    userId: "demo-user"
  },
  {
    id: randomUUID(),
    title: "Atomic Habits",
    author: "James Clear",
    status: "want-to-read",
    userId: "demo-user"
  }
];

function validateBody(schema, body) {
  const result = schema.safeParse(body);

  if (!result.success) {
    return {
      valid: false,
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message
      }))
    };
  }

  return { valid: true, data: result.data };
}

export function getAllBooks(req, res) {
  res.status(200).json(books);
}

export function getBookById(req, res, next) {
  const book = books.find((item) => item.id === req.params.id);

  if (!book) {
    return next({
      status: 404,
      message: "Book not found",
      details: { id: req.params.id }
    });
  }

  res.status(200).json(book);
}

export function createBook(req, res, next) {
  const result = validateBody(createBookSchema, req.body);

  if (!result.valid) {
    return next({
      status: 400,
      message: "Invalid book data",
      details: result.errors
    });
  }

  const book = { id: randomUUID(), ...result.data };
  books.push(book);
  res.status(201).json(book);
}

export function updateBook(req, res, next) {
  const book = books.find((item) => item.id === req.params.id);

  if (!book) {
    return next({
      status: 404,
      message: "Book not found",
      details: { id: req.params.id }
    });
  }

  const result = validateBody(updateBookSchema, req.body);

  if (!result.valid) {
    return next({
      status: 400,
      message: "Invalid book data",
      details: result.errors
    });
  }

  Object.assign(book, result.data);
  res.status(200).json(book);
}

export function deleteBook(req, res, next) {
  const index = books.findIndex((item) => item.id === req.params.id);

  if (index === -1) {
    return next({
      status: 404,
      message: "Book not found",
      details: { id: req.params.id }
    });
  }

  books.splice(index, 1);
  res.status(204).end();
}
