
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: 1,
      maxlength: 200
    },

    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
      minlength: 1,
      maxlength: 120
    },

    status: {
      type: String,
      required: [true, "Status is required"],
      enum: ["want-to-read", "reading", "finished"]
    },

    rating: {
      type: Number,
      min: 1,
      max: 5
    },

    notes: {
      type: String,
      maxlength: 2000,
      default: ""
    },

    publishedYear: {
      type: Number,
      min: 1,
      max: 9999,
      validate: Number.isInteger
    },

    userId: {
      type: String,
      required: [true, "User ID is required"],
      trim: true,
      maxlength: 100
    },

    goal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Goal",
      default: null
    }
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;
