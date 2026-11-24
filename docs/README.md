BookTrack – Personal Book Collection Tracker

Group 13

BookTrack is a full-stack web application that helps readers organize and manage their personal book collections. Users can add books, track their reading progress, rate books, and keep personal notes.

The application uses a Next.js frontend connected to an Express REST API.

Group Members
Pre808 (@pre808)
Technologies Used
Frontend
Next.js 16
React
JavaScript
HTML and CSS
Next.js App Router
Backend
Node.js
Express.js
REST API
External API
Open Library Book Search API
Development Tools
Visual Studio Code
PowerShell
Git and GitHub
Project Structure
text
cpan212-project-group-13/
│
├── api/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── web/
│   ├── app/
│   │   ├── books/
│   │   │   ├── [id]/
│   │   │   │   └── edit/
│   │   │   ├── new/
│   │   │   └── search/
│   │   ├── components/
│   │   ├── context/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── public/
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── docs/
│   ├── proposal.md
│   └── wireframes/
│
├── wireframes/
│
├── .gitignore
└── README.md

Main Features
View a collection of books.
Add new books to the collection.
View individual book details.
Edit existing books.
Delete books.
Track reading progress using three statuses:
Want to Read
Currently Reading
Finished
Add ratings and personal notes.
Search for book information using the Open Library API.
Frontend Pages

The Next.js frontend includes the following pages:

Page	Description
Home (/)	Displays the book collection
Book Details (/books/[id])	Displays information about an individual book
Add Book (/books/new)	Allows users to add a new book
Edit Book (/books/[id]/edit)	Allows users to update an existing book
Search Books (/books/search)	Provides book search functionality
External API

BookTrack uses the Open Library Book Search API to search for book information.

Documentation: https://openlibrary.org/dev/docs/api/search

The API does not require an API key.

Search results can provide information such as:

Book titles
Authors
Publication years

The Express backend handles requests to the external API, and the frontend displays the results through the backend endpoint.

Installation and Setup

You need Node.js 24 or later and npm installed.

1. Clone the Repository
bash
git clone https://github.com/pre808/cpan212-project-group-13.git
cd cpan212-project-group-13

2. Start the Express Backend

Open a terminal and navigate to the API folder:

bash
cd api
npm install


Create a .env file if required by the API configuration.

Start the backend:

bash
npm run dev


The Express API runs at:

text
http://localhost:4000

3. Start the Next.js Frontend

Open a second terminal and navigate to the web folder:

bash
cd web
npm install


Create your environment file from the example:

bash
Copy-Item .env.example .env.local


The frontend environment configuration is:

env
API_URL=http://localhost:4000


Start the Next.js development server:

bash
npm run dev


The frontend runs at:

text
http://localhost:3000


Make sure both the backend and frontend are running at the same time.

API Integration

The frontend communicates with the Express backend using HTTP requests.

The application uses:

GET requests to retrieve books.
POST requests to create books.
PATCH requests to update books.
DELETE requests to remove books.

The Next.js configuration uses API rewrites to forward browser requests through /api/ to the Express backend.

The frontend does not communicate directly with the Open Library API.

Testing

The following functionality should be tested:

Open the homepage and confirm that the book collection loads.
Add a new book using the form.
Confirm that the new book appears in the collection.
Open an individual book's details page.
Edit an existing book and confirm the changes.
Delete a book and confirm it is removed.
Search for book information using the Open Library feature.
Test form validation by submitting invalid or missing information.
Verify that the frontend displays appropriate error messages when the API is unavailable.
Milestones
M1 – Proposal and API Design
Developed the BookTrack project proposal.
Identified the main application features.
Designed the data models and API endpoints.
Created wireframes for the main application pages.
M2 – Express REST API
Developed the Express backend.
Implemented REST API endpoints for book management.
Added request validation and error handling.
Integrated the Open Library API.
Implemented external API caching and timeout handling.
M3 – Next.js Frontend
Developed the frontend using Next.js 16 and React.
Created the homepage and book collection interface.
Implemented book creation, details, editing and search pages.
Connected the frontend to the existing Express backend.
Implemented shared React Context state.
Added loading, empty and error states.
Added form validation and user notifications.
Repository

GitHub: https://github.com/pre808/cpan212-project-group-13

M4 - MongoDB Persistence

Connected the Express API to MongoDB using Mongoose.
Created Book and Goal models with validation.
Updated the book and goal endpoints to use MongoDB.
Added a relationship between books and reading goals.
Added search, filtering, sorting and pagination to the books collection.
Created a seed script with sample books and reading goals.
Updated the frontend to support the book list features.
Tested the API endpoints and database connection.
