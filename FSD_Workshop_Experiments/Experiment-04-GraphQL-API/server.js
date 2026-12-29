const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = process.env.PORT || 4000;

const books = [
  { id: '1', title: 'Learning Web Design', author: 'Jennifer Robbins', year: 2012 },
  { id: '2', title: 'Web Development with Node and Express', author: 'Ethan Brown', year: 2014 }
];
let nextId = 3;

const schema = buildSchema(`
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int
  }

  type Query {
    books(author: String): [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!, year: Int): Book!
    deleteBook(id: ID!): Boolean!
  }
`);

const root = {
  books: ({ author }) =>
    author ? books.filter(b => b.author.toLowerCase().includes(author.toLowerCase())) : books,

  book: ({ id }) => books.find(b => b.id === id),

  addBook: ({ title, author, year }) => {
    const book = { id: String(nextId++), title, author, year };
    books.push(book);
    return book;
  },

  deleteBook: ({ id }) => {
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return false;
    books.splice(index, 1);
    return true;
  }
};

app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));

app.listen(PORT, () => console.log(`GraphQL server running at http://localhost:${PORT}/graphql`));
