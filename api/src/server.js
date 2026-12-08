import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import MongoStore from "connect-mongo";
import helmet from "helmet";

import booksRouter from "./routes/booksRoutes.js";
import goalsRouter from "./routes/goalsRoutes.js";
import authRouter from "./routes/authRoutes.js";

import {
  notFoundHandler,
  errorHandler,
} from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 4000;

mongoose.set("sanitizeFilter", true);

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(helmet());
app.use(express.json());

app.use(
  session({
    name: "booktrack.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "sessions",
      ttl: 14 * 24 * 60 * 60,
    }),
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 14 * 24 * 60 * 60 * 1000,
    },
  })
);

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the BookTrack API!",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/books", booksRouter);
app.use("/api/goals", goalsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  if (!process.env.MONGODB_URI) {
    console.error("ERROR: MONGODB_URI is missing. Configure api/.env");
    process.exit(1);
  }

  if (!process.env.SESSION_SECRET) {
    console.error("ERROR: SESSION_SECRET is missing. Configure api/.env");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB successfully!");

    app.listen(PORT, () => {
      console.log(`BookTrack API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start BookTrack API:", error.message);
    process.exit(1);
  }
}

startServer();
