# Experiment 10 - Library API on GitHub

An Express and MongoDB project with a clean folder structure, a README and a `.gitignore`.

```
src/
  config/db.js                    database connection
  controllers/bookController.js   request handlers
  models/Book.js                  Mongoose schema
  routes/bookRoutes.js            API routes
  server.js                       entry point
.env.example                      sample environment variables
.gitignore                        keeps node_modules and .env out of Git
```

## Setup

```
npm install
copy .env.example .env
npm start
```

| Variable | Example | Purpose |
|----------|---------|---------|
| MONGO_URI | mongodb://127.0.0.1:27017/libraryDB | MongoDB connection string (required) |
| PORT | 5000 | Server port |

## API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| POST | /api/books | Add a book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |

```json
{ "title": "Learning Web Design", "author": "Jennifer Robbins", "copies": 3 }
```

## Pushing a project to GitHub

```
git init
git add .
git commit -m "Add library API"
git branch -M main
git remote add origin <repository URL>
git push -u origin main
```
