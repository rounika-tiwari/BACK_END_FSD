# Campus Help Desk

A MERN application where students report campus problems and follow them until they are fixed.

- **GitHub repository:** https://github.com/rounika-tiwari/BACK_END_FSD
- **Live link:** _not deployed yet_

![Help desk](screenshots/help-desk.png)
![Requests in progress](screenshots/in-progress.png)

## Features

- Submit, edit and delete requests
- Track each request as Open, In Progress or Resolved
- Search by name, email or problem, and filter by category and status
- Works on phones and computers

## Technology stack

MongoDB with Mongoose, Express.js, React (Vite), Node.js

## Setup

MongoDB must be running, or use a MongoDB Atlas connection string. In this folder:

```
npm install
copy .env.example .env
npm run dev
```

In a second terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## Environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| MONGO_URI | mongodb://127.0.0.1:27017/helpDeskDB | MongoDB connection string |
| PORT | 5000 | Server port |

## API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/requests?search=&category=&status= | List requests with a count for each status |
| GET | /api/requests/:id | Get one request |
| POST | /api/requests | Submit a request |
| PUT | /api/requests/:id | Update a request or its status |
| DELETE | /api/requests/:id | Delete a request |

## Tests

```
npm test
```

## Deploy on Render

1. Create a MongoDB Atlas database and allow access from `0.0.0.0/0`.
2. In Render, create a **Web Service** from this repository with the root directory `Campus-Help-Desk`.
3. Build command: `npm install && npm run build`. Start command: `npm start`.
4. Add the Atlas connection string as `MONGO_URI`.

There is no login, so anyone with the live URL can change the requests.
