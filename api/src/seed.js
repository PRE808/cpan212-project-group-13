import mongoose from "mongoose";
import Book from "./models/Book.js";
import Goal from "./models/Goal.js";

async function seedDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing from api/.env");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB for seeding.");

  await Book.deleteMany({});
  await Goal.deleteMany({});

  const goals = await Goal.insertMany([
    {
      name: "2026 Reading Challenge",
      targetBooks: 12,
      year: 2026,
      description: "Read one book every month.",
      userId: "demo-user"
    },
    {
      name: "Summer Reading",
      targetBooks: 5,
      year: 2026,
      description: "Enjoy five books over the summer.",
      userId: "demo-user"
    },
    {
      name: "Personal Development",
      targetBooks: 8,
      year: 2026,
      description: "Focus on learning and personal growth.",
      userId: "demo-user"
    }
  ]);

  const titles = [
    ["Harry Potter and the Philosopher's Stone", "J. K. Rowling"],
    ["The Hobbit", "J. R. R. Tolkien"],
    ["Atomic Habits", "James Clear"],
    ["The Great Gatsby", "F. Scott Fitzgerald"],
    ["Pride and Prejudice", "Jane Austen"],
    ["1984", "George Orwell"],
    ["The Alchemist", "Paulo Coelho"],
    ["To Kill a Mockingbird", "Harper Lee"],
    ["The Book Thief", "Markus Zusak"],
    ["The Hunger Games", "Suzanne Collins"],
    ["Little Women", "Louisa May Alcott"],
    ["The Catcher in the Rye", "J. D. Salinger"],
    ["The Fault in Our Stars", "John Green"],
    ["The Silent Patient", "Alex Michaelides"],
    ["Educated", "Tara Westover"],
    ["Becoming", "Michelle Obama"],
    ["The Midnight Library", "Matt Haig"],
    ["Dune", "Frank Herbert"],
    ["The Kite Runner", "Khaled Hosseini"],
    ["The Four Agreements", "Don Miguel Ruiz"],
    ["Sapiens", "Yuval Noah Harari"],
    ["Deep Work", "Cal Newport"],
    ["The Power of Habit", "Charles Duhigg"],
    ["A Man Called Ove", "Fredrik Backman"],
    ["The Martian", "Andy Weir"],
    ["The Giver", "Lois Lowry"],
    ["The Road", "Cormac McCarthy"],
    ["The Outsiders", "S. E. Hinton"],
    ["Thinking, Fast and Slow", "Daniel Kahneman"],
    ["The Psychology of Money", "Morgan Housel"]
  ];

  const statuses = ["finished", "reading", "want-to-read"];

  const books = titles.map(([title, author], index) => ({
    title,
    author,
    status: statuses[index % statuses.length],
    rating: index % 5 + 1,
    notes: `Sample book ${index + 1} for BookTrack.`,
    publishedYear: 1990 + (index % 35),
    userId: "demo-user",
    goal: goals[index % goals.length]._id
  }));

  await Book.insertMany(books);

  console.log(`Created ${goals.length} reading goals.`);
  console.log(`Created ${books.length} books.`);
  console.log("Database seeding completed.");
}

seedDatabase()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
