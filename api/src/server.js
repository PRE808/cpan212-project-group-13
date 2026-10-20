
import express from "express";
import booksRouter from "./routes/booksRoutes.js";
import goalsRouter from "./routes/goalsRoutes.js";
import {
  notFoundHandler,
  errorHandler
} from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the BookTrack API!"
  });
});

app.use("/api/books", booksRouter);
app.use("/api/goals", goalsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`BookTrack API running at http://localhost:${PORT}`);
});



