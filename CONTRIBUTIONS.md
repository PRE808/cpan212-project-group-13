# Contributions

## M4 - MongoDB

For this milestone, I worked on connecting the BookTrack backend to MongoDB.

My work included:
- Setting up the MongoDB connection with Mongoose.
- Creating the Book and Goal models.
- Updating the API so books and goals are saved in MongoDB.
- Connecting books to their reading goals.
- Adding search, filters, sorting and pagination to the books list.
- Creating a seed script with sample books and goals.
- Updating the frontend to work with the new book list features.
- Testing the API and checking that the frontend works with the database.

## M5 - Authentication and Security

For this milestone, I implemented user authentication and secured BookTrack's API.

My work included:
- Creating the User model with unique email addresses and bcrypt password hashing.
- Adding registration, login, logout, and current-user endpoints.
- Implementing MongoDB-backed sessions with secure cookie settings.
- Protecting book and goal create, update, and delete routes.
- Enforcing record ownership so only the owner or an administrator can edit or delete records.
- Adding login and registration rate limiting and Helmet security headers.
- Creating frontend registration and login pages and signed-in header controls.
- Testing authentication, unauthorized access, and record ownership for books and goals.
- Updating API documentation and environment examples.
