# Experiment 4 - Basic GraphQL API

A book API built with `express-graphql`. Data is kept in memory.

```
npm install
npm start
```

Open http://localhost:4000/graphql and run:

```graphql
{ books { id title author year } }

{ books(author: "ethan") { title } }

{ book(id: "1") { title year } }

mutation { addBook(title: "Node.js Basics", author: "R. Sharma", year: 2025) { id title } }

mutation { deleteBook(id: "1") }
```

![GraphiQL](screenshots/graphiql.png)
