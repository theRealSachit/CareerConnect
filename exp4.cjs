//experiment 4 server.js
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const PORT = 3004;

// 1. GraphQL Schema
const schema = buildSchema(`
  type Query {
    hello: String
    greet(name: String!): String
    add(a: Int!, b: Int!): Int
  }
`);

// 2. Resolvers
const root = {
  hello: () => 'Hello from GraphQL API!',
  greet: ({ name }) => `Hello, ${name}! Welcome to Experiment 4.`,
  add: ({ a, b }) => a + b,
};

const app = express();

// 3. GraphQL endpoint with GraphiQL playground
app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});