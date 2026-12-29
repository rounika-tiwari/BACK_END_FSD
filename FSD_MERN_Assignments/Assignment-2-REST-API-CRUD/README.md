# Assignment 2 - RESTful API with Express and MongoDB

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /students | Add a student |
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

```
npm install
npm start
```

Start MongoDB first. Test with Postman or Thunder Client (Body > raw > JSON):

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```
