# Experiment 7 - MongoDB Setup

Creates the database `studentDB` with a collection named `students`.

## Install MongoDB

- **Local:** install MongoDB Community Server from https://www.mongodb.com/try/download/community and keep "Install MongoDB as a Service" selected.
- **Atlas:** create a free cluster at https://www.mongodb.com/atlas, add a database user, allow your IP address, and copy the connection string.

## Run

```
npm install
npm start
```

| Variable | Default | Purpose |
|----------|---------|---------|
| MONGO_URI | mongodb://127.0.0.1:27017 | MongoDB server to connect to |

For Atlas in PowerShell, run `$env:MONGO_URI = "<connection string>"` before `npm start`.

## The same steps in mongosh

```
use studentDB
db.createCollection("students")
show collections
```
