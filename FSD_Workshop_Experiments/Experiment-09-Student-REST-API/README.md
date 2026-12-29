# Experiment 9 - Student REST API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /students | Add a new student |
| GET | /students | Get all students |
| PUT | /students/:id | Update a student by ID |
| DELETE | /students/:id | Delete a student |

```
npm install
npm start
```

MongoDB must be running.

| Variable | Default |
|----------|---------|
| MONGO_URI | mongodb://127.0.0.1:27017/studentDB |
| PORT | 5000 |

Example body for POST in Postman:

```json
{ "rollNo": 106, "name": "Ananya", "age": 21, "course": "CSE" }
```
