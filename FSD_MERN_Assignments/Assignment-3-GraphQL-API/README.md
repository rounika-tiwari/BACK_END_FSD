# Assignment 3 - Basic GraphQL API

```
npm install
npm start
```

Open http://localhost:4000/graphql and run:

```graphql
{ hello }

{ students { id name course } }

{ student(id: "1") { name course } }

mutation { addStudent(name: "Riya", course: "ECE") { id name course } }
```

Data is kept in memory, so added students are lost when the server restarts.

![GraphiQL](../screenshots/assignment-3-graphiql.png)
