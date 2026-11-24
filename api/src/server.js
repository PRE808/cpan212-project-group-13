
import express from "express";
import mongoose from "mongoose";

import booksRouter from "./routes/booksRoutes.js";
import goalsRouter from "./routes/goalsRoutes.js";

import {
  notFoundHandler,
  errorHandler
} from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Enable Mongoose query filter sanitization
mongoose.set("sanitizeFilter", true);

app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the BookTrack API!"
  });
});

app.use("/api/books", booksRouter);
app.use("/api/goals", goalsRouter);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Connect to MongoDB before starting the API
async function startServer() {
  if (!process.env.MONGODB_URI) {
    console.error(
      "ERROR: MONGODB_URI is missing. Please configure it in api/.env"
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB successfully!");

    app.listen(PORT, () => {
      console.log(
        `BookTrack API running at http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }
}

startServer();




