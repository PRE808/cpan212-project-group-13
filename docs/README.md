# BookTrack â€“ Personal Book Collection Tracker

**Group 13**

BookTrack is a full-stack web application that helps readers organize and manage their personal book collections. Users can add books, track their reading progress, rate books, write personal notes, and organize their reading goals.

The application uses a Next.js frontend connected to an Express REST API, with MongoDB for persistent data storage.

## Group Members

- Pre808 (@pre808)

## Technologies Used

**Frontend**
- Next.js 16
- React
- JavaScript
- HTML and CSS
- Next.js App Router

**Backend**
- Node.js
- Express.js
- REST API
- Mongoose

**Database**
- MongoDB

**Authentication and Security**
- bcryptjs for password hashing
- express-session for session management
- connect-mongo for MongoDB-backed sessions
- Helmet for security headers
- express-rate-limit for authentication rate limiting

**External API**
- Open Library Book Search API

**Development Tools**
- Visual Studio Code
- PowerShell
- Git and GitHub

## Project Structure

```text
cpan212-project-group-13/
â”‚
â”œâ”€â”€ api/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”œâ”€â”€ middleware/
â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â”œâ”€â”€ validators/
â”‚   â”‚   â””â”€â”€ server.js
â”‚   â”œâ”€â”€ .env.example
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ README.md
â”‚
â”œâ”€â”€ web/
â”‚   â”œâ”€â”€ app/
â”‚   â”‚   â”œâ”€â”€ books/
â”‚   â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ context/
â”‚   â”‚   â”œâ”€â”€ login/
â”‚   â”‚   â”œâ”€â”€ register/
â”‚   â”‚   â”œâ”€â”€ globals.css
â”‚   â”‚   â”œâ”€â”€ layout.js
â”‚   â”‚   â””â”€â”€ page.js
â”‚   â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ .env.example
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ README.md
â”‚
â”œâ”€â”€ docs/
â”‚   â”œâ”€â”€ api/
â”‚   â”œâ”€â”€ proposal.md
â”‚   â””â”€â”€ wireframes/
â”‚
â”œâ”€â”€ wireframes/
â”œâ”€â”€ CONTRIBUTIONS.md
â”œâ”€â”€ .gitignore
â””â”€â”€ README.md
```

## Main Features

- View a collection of books.
- Add new books to the collection.
- View individual book details.
- Edit existing books.
- Delete books.
- Track reading progress using three statuses:
  - Want to Read
  - Currently Reading
  - Finished
- Add ratings and personal notes.
- Search for book information using the Open Library API.
- Create and manage reading goals.
- Search, filter, sort, and paginate the book collection.
- Register and sign in using an account.
- Secure book and goal operations using authentication and ownership checks.

## Frontend Pages

The Next.js frontend includes the following pages:

| Page | Description |
|---|---|
| Home (`/`) | Displays the book collection |
| Book Details (`/books/[id]`) | Displays information about an individual book |
| Add Book (`/books/new`) | Allows users to add a new book |
| Edit Book (`/books/[id]/edit`) | Allows users to update an existing book |
| Search Books (`/books/search`) | Provides book search functionality |
| Login (`/login`) | Allows existing users to sign in |
| Register (`/register`) | Allows new users to create an account |

## External API

BookTrack uses the Open Library Book Search API to search for book information.

Documentation: https://openlibrary.org/dev/docs/api/search

The API does not require an API key.

Search results can provide information such as:
- Book titles
- Authors
- Publication years

The Express backend handles requests to the external API, and the frontend displays the results through the backend endpoint.

## Database

BookTrack uses MongoDB with Mongoose to store application data.

The database includes:
- **Books:** Stores book information, reading status, ratings, notes, and ownership.
- **Goals:** Stores reading goals and their associated information.
- **Users:** Stores account information, including unique email addresses and securely hashed passwords.

Books and reading goals are associated with their respective owners.

## Authentication and Security

BookTrack includes user authentication and authorization to protect user accounts and personal records.

**Authentication features**
- User registration.
- User login and logout.
- Current-user authentication endpoint.
- Password hashing using bcrypt.
- MongoDB-backed session storage.
- HTTP-only session cookies.

**Authorization and ownership**
- Users must be authenticated to create, edit, or delete books and reading goals.
- Users can only modify records they own.
- Administrators can manage records.
- Record ownership is assigned by the backend using the authenticated user's session.

**Security protections**
- Helmet security headers.
- Rate limiting on registration and login endpoints.
- Password hashes are excluded from API responses.
- Session cookies use secure settings in production.
- Request validation and centralized error handling.

**Authentication API endpoints**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Retrieve the currently authenticated user |

**Authorization responses**
- HTTP 401 Unauthorized: The user is not authenticated.
- HTTP 403 Forbidden: The authenticated user does not own the requested record and is not an administrator.

## Installation and Setup

Requirements:
- Node.js 24 or later
- npm
- MongoDB database

### 1. Clone the Repository

```bash
git clone https://github.com/pre808/cpan212-project-group-13.git
cd cpan212-project-group-13
```

### 2. Start the Express Backend

Open a terminal and navigate to the API folder:

```bash
cd api
npm install
```

Create your environment file:

```powershell
Copy-Item .env.example .env
```

Configure the following environment variables in `api/.env`:

```env
PORT=4000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_long_random_session_secret
```

Use your own MongoDB connection string and a long, random session secret. Never commit your `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

The Express API runs at:

http://localhost:4000

### 3. Start the Next.js Frontend

Open a second terminal and navigate to the web folder:

```bash
cd web
npm install
```

Create your frontend environment file:

```powershell
Copy-Item .env.example .env.local
```

Configure the frontend API URL if required by the environment configuration:

```env
API_URL=http://localhost:4000
```

Start the Next.js development server:

```bash
npm run dev
```

The frontend runs at:

http://localhost:3000

Make sure both the backend and frontend are running at the same time.

## API Integration

The frontend communicates with the Express backend using HTTP requests.

The application uses:
- GET requests to retrieve books and goals.
- POST requests to create books, goals, and user accounts.
- PATCH requests to update books and goals.
- DELETE requests to remove books and goals.

Authentication endpoints handle registration, login, logout, and current-user information.

The Next.js configuration uses API rewrites to forward browser requests through `/api/` to the Express backend.

The frontend does not communicate directly with the Open Library API.

## Testing

The following functionality should be tested:

**Book management**
1. Open the homepage and confirm that the book collection loads.
2. Add a new book using the form.
3. Confirm that the new book appears in the collection.
4. Open an individual book's details page.
5. Edit an existing book and confirm the changes.
6. Delete a book and confirm it is removed.
7. Search for book information using the Open Library feature.

**Authentication**
1. Register a new user account.
2. Sign in using the registered account.
3. Confirm that the signed-in user appears in the navigation header.
4. Sign out and verify that the session ends.
5. Verify that unauthenticated write requests return HTTP 401.

**Authorization and ownership**
1. Create a book or goal using User A.
2. Sign in as User B.
3. Attempt to edit or delete User A's record.
4. Verify that the API returns HTTP 403.
5. Verify that User A can still edit and delete their own records.

**Validation and error handling**
- Test form validation by submitting invalid or missing information.
- Verify that the frontend displays appropriate error messages when the API is unavailable.
- Verify that authentication rate limiting is applied to registration and login.

## Project Milestones

### M1 â€“ Proposal and API Design

- Developed the BookTrack project proposal.
- Identified the main application features.
- Designed the data models and API endpoints.
- Created wireframes for the main application pages.

### M2 â€“ Express REST API

- Developed the Express backend.
- Implemented REST API endpoints for book management.
- Added request validation and error handling.
- Integrated the Open Library API.
- Implemented external API caching and timeout handling.

### M3 â€“ Next.js Frontend

- Developed the frontend using Next.js 16 and React.
- Created the homepage and book collection interface.
- Implemented book creation, details, editing, and search pages.
- Connected the frontend to the existing Express backend.
- Implemented shared React Context state.
- Added loading, empty, and error states.
- Added form validation and user notifications.

### M4 â€“ MongoDB Persistence

- Connected the Express API to MongoDB using Mongoose.
- Created Book and Goal models with validation.
- Updated the book and goal endpoints to use MongoDB.
- Added a relationship between books and reading goals.
- Added search, filtering, sorting, and pagination to the books collection.
- Created a seed script with sample books and reading goals.
- Updated the frontend to support the book list features.
- Tested the API endpoints and database connection.

### M5 â€“ Authentication and Security

- Created the User model with unique email addresses and password hashing using bcrypt.
- Implemented user registration, login, logout, and current-user endpoints.
- Added MongoDB-backed session management using Express sessions and connect-mongo.
- Configured HTTP-only session cookies and secure production settings.
- Protected book and goal create, update, and delete operations.
- Implemented record ownership checks so users can only modify their own records unless they are administrators.
- Added Helmet security headers.
- Implemented rate limiting for registration and login endpoints.
- Created frontend login and registration pages.
- Added authentication status and sign-out functionality to the navigation header.
- Tested authentication, unauthorized access, and ownership protections for books and goals.

## Repository

GitHub: https://github.com/pre808/cpan212-project-group-13

For additional API setup information, see `api/README.md`.


Connected the Express API to MongoDB using Mongoose.
Created Book and Goal models with validation.
Updated the book and goal endpoints to use MongoDB.
Added a relationship between books and reading goals.
Added search, filtering, sorting and pagination to the books collection.
Created a seed script with sample books and reading goals.
Updated the frontend to support the book list features.
Tested the API endpoints and database connection.

M5 - Authentication and Security

Implemented user registration, login, logout, and current-user endpoints.
Added bcrypt password hashing and MongoDB-backed sessions.
Protected book and goal write operations with authentication and ownership checks.
Added Helmet security headers and authentication rate limiting.
Created frontend login and registration pages.
Tested authentication and ownership protections for books and goals.
