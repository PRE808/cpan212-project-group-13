import mongoose from "mongoose";
import Book from "../models/Book.js";
import {
  createBookSchema,
  updateBookSchema
} from "../validators/booksValidator.js";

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

function formatBook(book) {
  const data = book.toObject ? book.toObject() : book;
  return { ...data, id: data._id?.toString() };
}

function isOwnerOrAdmin(book, user) {
  return (
    String(book.userId) === user._id.toString() ||
    user.role === "admin"
  );
}

export async function getAllBooks(req, res, next) {
  try {
    const page = Number.parseInt(req.query.page ?? "1", 10);
    const limit = Number.parseInt(req.query.limit ?? "10", 10);
    const status = req.query.status;
    const search = req.query.search;
    const sort = req.query.sort ?? "createdAt";

    const allowedSorts = {
      title: { title: 1 },
      author: { author: 1 },
      rating: { rating: -1 },
      createdAt: { createdAt: -1 }
    };

    if (!Number.isInteger(page) || page < 1) {
      return next({
        status: 400,
        message: "Page must be a positive integer",
        details: [{ field: "page", message: "Invalid page number" }]
      });
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
      return next({
        status: 400,
        message: "Limit must be between 1 and 50",
        details: [{ field: "limit", message: "Invalid limit" }]
      });
    }

    if (!Object.hasOwn(allowedSorts, sort)) {
      return next({
        status: 400,
        message: "Invalid sort option",
        details: [{ field: "sort", message: "Unsupported sort field" }]
      });
    }

    const filter = {};

    if (status) {
      if (!["want-to-read", "reading", "finished"].includes(status)) {
        return next({
          status: 400,
          message: "Invalid reading status",
          details: [{ field: "status", message: "Unsupported status" }]
        });
      }
      filter.status = status;
    }

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: new RegExp(escapedSearch, "i") },
        { author: new RegExp(escapedSearch, "i") }
      ];
    }

    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .populate("goal")
      .sort(allowedSorts[sort])
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      items: books.map(formatBook),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    next(error);
  }
}

export async function getBookById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return next({
        status: 404,
        message: "Book not found",
        details: { id: req.params.id }
      });
    }

    const book = await Book.findById(req.params.id).populate("goal");

    if (!book) {
      return next({
        status: 404,
        message: "Book not found",
        details: { id: req.params.id }
      });
    }

    res.status(200).json(formatBook(book));
  } catch (error) {
    next(error);
  }
}

export async function createBook(req, res, next) {
  try {
    const result = validateBody(createBookSchema, req.body);

    if (!result.valid) {
      return next({
        status: 400,
        message: "Invalid book data",
        details: result.errors
      });
    }

    const book = await Book.create({
      ...result.data,
      userId: req.user._id.toString()
    });

    res.status(201).json(formatBook(book));
  } catch (error) {
    next(error);
  }
}

export async function updateBook(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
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

    const book = await Book.findById(req.params.id);

    if (!book) {
      return next({
        status: 404,
        message: "Book not found",
        details: { id: req.params.id }
      });
    }

    if (!isOwnerOrAdmin(book, req.user)) {
      return next({
        status: 403,
        message: "You do not have permission to update this book."
      });
    }

    Object.assign(book, result.data);
    await book.save();
    await book.populate("goal");

    res.status(200).json(formatBook(book));
  } catch (error) {
    next(error);
  }
}

export async function deleteBook(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return next({
        status: 404,
        message: "Book not found",
        details: { id: req.params.id }
      });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return next({
        status: 404,
        message: "Book not found",
        details: { id: req.params.id }
      });
    }

    if (!isOwnerOrAdmin(book, req.user)) {
      return next({
        status: 403,
        message: "You do not have permission to delete this book."
      });
    }

    await book.deleteOne();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}
