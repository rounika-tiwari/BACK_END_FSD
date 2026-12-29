# Experiment 5 - GET, POST, PUT and DELETE Routes

Routes written with only the built-in `http` module. No packages are needed and data is kept in memory.

```
node server.js
```

| Method | Route | Purpose |
|--------|-------|---------|
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

Example body for POST and PUT in Postman:

```json
{ "name": "Riya", "course": "ECE" }
```
