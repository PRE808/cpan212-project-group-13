import Link from "next/link";
import "./globals.css";
import { BookProvider } from "./context/BookContext";
import Notification from "./components/Notification";
import HeaderAuth from "./components/HeaderAuth";

export const metadata = {
  title: "BookTrack | Your Reading Collection",
  description: "Organize and track your personal reading collection.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <BookProvider>
          <header className="header">
            <Link href="/" className="logo">
              BookTrack
            </Link>

            <nav className="navigation">
              <Link href="/">My Books</Link>
              <Link href="/books/new">Add Book</Link>
              <Link href="/books/search">Discover</Link>
              <HeaderAuth />
            </nav>
          </header>

          <Notification />
          {children}

          <footer className="footer">
            BookTrack Copyright 2026 | Your reading journey, organized.
          </footer>
        </BookProvider>
      </body>
    </html>
  );
}
