# Experiment 11 - Dockerized Node.js and MongoDB App

Install Docker Desktop and start it first.

## Run the app and MongoDB together

```
docker compose up --build
```

Open http://localhost:3000. Stop with `docker compose down`; notes stay in the `mongo-data` volume.

## Build and run only the app image

This uses MongoDB installed on your own computer:

```
docker build -t notes-api .
docker run --rm -p 3000:3000 -e MONGO_URI=mongodb://host.docker.internal:27017/notesDB notes-api
```

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | / | App and database status |
| GET | /notes | Get all notes |
| POST | /notes | Add a note, for example `{ "text": "Learn Docker" }` |

| Variable | Default |
|----------|---------|
| MONGO_URI | mongodb://127.0.0.1:27017/notesDB |
| PORT | 3000 |
