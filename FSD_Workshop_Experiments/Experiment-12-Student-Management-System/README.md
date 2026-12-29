# Experiment 12 - Student Management System

A MERN application for managing student records.

- **GitHub repository:** https://github.com/rohankanaujia90/Backend_FSD
- **Live link:** _not deployed yet_

![Student list](screenshots/student-list.png)
![Edit student](screenshots/edit-student.png)

## Features

- Add, edit and delete students
- Search by name, roll number or email, and filter by course
- Pages of 10 students each
- Input checks on the server, with unique roll numbers
- Docker image that serves the API and the React app together

## Technology stack

MongoDB with Mongoose, Express.js, React (Vite), Node.js, Docker

## Setup

MongoDB must be running, or use a MongoDB Atlas connection string.

```
npm install
copy .env.example .env
npm run seed
npm run dev
```

In a second terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173. `npm run seed` is optional and adds five sample students.

## Environment variables

| Variable | Required | Example | Purpose |
|----------|----------|---------|---------|
| MONGO_URI | Yes | mongodb://127.0.0.1:27017/smsDB | MongoDB connection string |
| PORT | No | 5000 | Server port (Render sets this itself) |

## API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/students?search=&course=&page= | List students |
| GET | /api/students/:id | Get one student |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |
| GET | /api/health | Server and database status |

## Tests

```
npm test
```

## Docker

```
docker compose up --build
```

Open http://localhost:5000.

## Deploy on Render

1. Create a free MongoDB Atlas cluster and a database user. Under Network Access, allow `0.0.0.0/0` so that Render can connect.
2. Copy the connection string and put the database name `smsDB` before the `?`.
3. In Render, choose **New > Blueprint** and select this repository. Render reads `render.yaml` from the repository root.
4. Enter the connection string as `MONGO_URI` and apply the Blueprint.
5. Open the live URL and add it at the top of this README.

There is no login, so anyone with the live URL can change the records. Use sample data only.
