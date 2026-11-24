
import mongoose from "mongoose";

const goalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 1,
      maxlength: 120
    },

    targetBooks: {
      type: Number,
      required: [true, "Target books is required"],
      min: 1,
      validate: Number.isInteger
    },

    year: {
      type: Number,
      required: [true, "Year is required"],
      min: 1,
      max: 9999,
      validate: Number.isInteger
    },

    description: {
      type: String,
      maxlength: 1000,
      default: ""
    },

    userId: {
      type: String,
      required: [true, "User ID is required"],
      trim: true,
      maxlength: 100
    }
  },
  { timestamps: true }
);

// A goal can contain multiple books.
// Books are linked through their goal field.
goalSchema.virtual("books", {
  ref: "Book",
  localField: "_id",
  foreignField: "goal"
});

goalSchema.set("toJSON", { virtuals: true });
goalSchema.set("toObject", { virtuals: true });

const Goal = mongoose.model("Goal", goalSchema);

export default Goal;
