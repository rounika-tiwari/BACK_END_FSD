# Assignment 5 - Student Task Manager (MERN)

Keep track of study tasks with a subject, due date and priority.

- **GitHub repository:** https://github.com/rohankanaujia90/Backend_FSD
- **Live link:** _not deployed yet_

## Features

- Add, edit and delete tasks
- Mark tasks as completed
- Search by title or subject and filter by status
- Tasks sorted by due date and stored in MongoDB

## Technology stack

MongoDB with Mongoose, Express.js, React (Vite), Node.js

## Installation

Start MongoDB, then in this folder:

```
npm install
npm start
```

In a second terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173. To use another database, copy `.env.example` to `.env` and change `MONGO_URI`.

## API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Add a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Deployment

Express serves the built React app, so one web service is enough:

1. Create a MongoDB Atlas database and copy its connection string.
2. On a Node.js host such as Render, set the root directory to `FSD_MERN_Assignments/Assignment-5-MERN-Task-Manager`.
3. Build command: `npm install && npm run build`. Start command: `npm start`.
4. Add `MONGO_URI` as an environment variable on the host.
5. Put the live URL at the top of this README.

## Screenshot

![Task manager](../screenshots/assignment-5-task-manager.png)
